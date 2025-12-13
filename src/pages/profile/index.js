import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { signOut } from "next-auth/react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useMe } from "@/hooks/useMe";
import { useUpdateMe } from "@/hooks/useUpdateMe";
import { useChangePassword } from "@/hooks/useChangePassword";

function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-6 w-40 rounded bg-gray-200" />
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-12 rounded bg-gray-200" />
        ))}
      </div>
      <div className="h-10 w-32 rounded bg-gray-200" />
    </div>
  );
}

export default function ProfilePage() {
  const { data: me, isLoading, isError, error } = useMe();
  const updateMe = useUpdateMe();
  const changePassword = useChangePassword();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors: profileErrors },
  } = useForm({
    defaultValues: {
      first_name: "",
      last_name: "",
      phone: "",
    },
  });

  const {
    register: registerPwd,
    handleSubmit: handleSubmitPwd,
    reset: resetPwd,
    formState: { errors: pwdErrors },
  } = useForm({
    defaultValues: {
      current_password: "",
      new_password: "",
    },
  });

  useEffect(() => {
    if (me) {
      setValue("first_name", me.first_name || "");
      setValue("last_name", me.last_name || "");
      if (Object.prototype.hasOwnProperty.call(me, "phone")) {
        setValue("phone", me.phone || "");
      }
    }
  }, [me, setValue]);

  const onSubmitProfile = (values) => {
    updateMe.mutate(values);
  };

  const onSubmitPassword = async (values) => {
    try {
      await changePassword.mutateAsync(values);
      resetPwd();
      await signOut({ callbackUrl: "/login" });
    } catch (err) {
      // error handled in UI via mutation error message
    }
  };

  return (
    <DashboardLayout pageTitle="My Profile">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
              Settings
            </p>
            <h1 className="text-2xl font-semibold text-gray-900">My Profile</h1>
          </div>
        </div>

        {isLoading && (
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <LoadingSkeleton />
          </div>
        )}

        {!isLoading && isError && (
          <div className="rounded-xl bg-white p-6 text-sm text-red-600 ring-1 ring-red-200">
            Failed to load profile: {error?.message || "Unknown error"}
          </div>
        )}

        {!isLoading && !isError && me && (
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Profile info
                </h2>
                <form
                  onSubmit={handleSubmit(onSubmitProfile)}
                  className="mt-4 space-y-4"
                >
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        First name
                      </label>
                      <input
                        {...register("first_name")}
                        className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
                        placeholder="First name"
                      />
                      {profileErrors.first_name && (
                        <p className="mt-1 text-xs text-red-600">
                          {profileErrors.first_name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Last name
                      </label>
                      <input
                        {...register("last_name")}
                        className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
                        placeholder="Last name"
                      />
                      {profileErrors.last_name && (
                        <p className="mt-1 text-xs text-red-600">
                          {profileErrors.last_name.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {"phone" in me && (
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Phone
                      </label>
                      <input
                        {...register("phone")}
                        className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
                        placeholder="Phone"
                      />
                      {profileErrors.phone && (
                        <p className="mt-1 text-xs text-red-600">
                          {profileErrors.phone.message}
                        </p>
                      )}
                    </div>
                  )}

                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Email
                    </label>
                    <input
                      value={me.email || ""}
                      disabled
                      className="mt-1 w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-600"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      Email cannot be changed.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={updateMe.isLoading}
                    className="flex cursor-pointer items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {updateMe.isLoading && <Spinner />}
                    Save changes
                  </button>

                  {updateMe.isError && (
                    <p className="text-sm text-red-600">
                      {updateMe.error?.message || "Failed to update profile"}
                    </p>
                  )}

                  {updateMe.isSuccess && (
                    <p className="text-sm text-emerald-600">
                      Profile updated successfully.
                    </p>
                  )}
                </form>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Change password
                </h2>
                <form
                  onSubmit={handleSubmitPwd(onSubmitPassword)}
                  className="mt-4 space-y-4"
                >
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Current password
                    </label>
                    <input
                      type="password"
                      {...registerPwd("current_password", { required: true })}
                      className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
                      placeholder="Current password"
                    />
                    {pwdErrors.current_password && (
                      <p className="mt-1 text-xs text-red-600">
                        This field is required.
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      New password
                    </label>
                    <input
                      type="password"
                      {...registerPwd("new_password", { required: true })}
                      className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
                      placeholder="New password"
                    />
                    {pwdErrors.new_password && (
                      <p className="mt-1 text-xs text-red-600">
                        This field is required.
                      </p>
                    )}
                  </div>

                  {changePassword.isError && (
                    <p className="text-sm text-red-600">
                      {formatError(changePassword.error)}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={changePassword.isLoading}
                    className="flex cursor-pointer items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {changePassword.isLoading && <Spinner />}
                    Update password
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin text-white"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}

function formatError(error) {
  const message = error?.message || "Failed to update password";
  return message;
}
