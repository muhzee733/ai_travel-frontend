import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { signIn, useSession } from "next-auth/react";
import { useRegisterMutation } from "@/lib/apiSlice";
import Link from "next/link";
import { formatApiError } from "@/lib/errorUtils";
import Head from "next/head";

export default function SignupPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [register, { isLoading }] = useRegisterMutation();
  const [form, setForm] = useState({
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    confirm_password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [contactOptIn, setContactOptIn] = useState(true);
  const [acceptedPolicies, setAcceptedPolicies] = useState(false);

  useEffect(() => {
    if (session?.user) {
      router.push("/dashboard");
    }
  }, [session, router]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!acceptedPolicies) {
      setError("Please accept the policies to continue.");
      return;
    }

    if (form.password !== form.confirm_password) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const res = await register(form).unwrap();
      if (res?.success) {
        await signIn("credentials", {
          redirect: false,
          email: form.email,
          password: form.password,
          callbackUrl: "/dashboard",
        });
        router.push("/dashboard");
      } else {
        setError("Unable to sign up. Try again.");
      }
    } catch (err) {
      setError(formatApiError(err?.data?.error || err));
    }
  };

  const generatePassword = () => {
    // simple generator using crypto; fallback to Math.random if unavailable
    const base =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID().replace(/-/g, "")
        : Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    const pwd = base.slice(0, 16);
    setForm((prev) => ({ ...prev, password: pwd, confirm_password: pwd }));
  };

  return (
    <>
      <Head>
        <title>Sign Up | Airtrail</title>
        <meta
          name="description"
          content="Create your Airtrail account to plan and manage trips."
        />
      </Head>
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-50">
        <div className="w-full max-w-md rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold">Create your account</h1>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="you@example.com"
            className="w-full cursor-text rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-400 focus:border-cyan-400/60"
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              name="first_name"
              value={form.first_name}
              onChange={handleChange}
              type="text"
              placeholder="First name"
              className="w-full cursor-text rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-400 focus:border-cyan-400/60"
              required
            />
            <input
              name="last_name"
              value={form.last_name}
              onChange={handleChange}
              type="text"
              placeholder="Last name"
              className="w-full cursor-text rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-400 focus:border-cyan-400/60"
              required
            />
          </div>
          <div className="relative">
            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full cursor-text rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-12 text-sm text-white outline-none ring-0 placeholder:text-slate-400 focus:border-cyan-400/60"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute inset-y-0 right-0 px-3 text-xs font-semibold text-slate-200 hover:text-white"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <div className="relative">
            <input
              name="confirm_password"
              value={form.confirm_password}
              onChange={handleChange}
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm password"
              className="w-full cursor-text rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-12 text-sm text-white outline-none ring-0 placeholder:text-slate-400 focus:border-cyan-400/60"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirm((s) => !s)}
              className="absolute inset-y-0 right-0 px-3 text-xs font-semibold text-slate-200 hover:text-white"
            >
              {showConfirm ? "Hide" : "Show"}
            </button>
          </div>
          <button
            type="button"
            onClick={generatePassword}
            className="w-full cursor-pointer rounded-xl border border-cyan-400/40 bg-white/5 px-4 py-3 text-sm font-semibold text-cyan-100 transition hover:-translate-y-0.5 hover:border-cyan-300/80 hover:bg-cyan-400/10"
          >
            Generate strong password
          </button>

          <div className="space-y-3">
            <label className="flex items-start gap-3 text-sm text-slate-200">
              <input
                type="checkbox"
                checked={acceptedPolicies}
                onChange={(e) => setAcceptedPolicies(e.target.checked)}
                className="mt-1 h-4 w-4 cursor-pointer accent-cyan-400"
                required
              />
              <span>
                By signing in or creating an account, you agree to Airtrail&apos;s{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-cyan-100 underline-offset-4 hover:underline"
                >
                  Privacy Policy
                </Link>
                ,{" "}
                <Link
                  href="/user-agreement"
                  className="font-semibold text-cyan-100 underline-offset-4 hover:underline"
                >
                  User Agreement
                </Link>{" "}
                and{" "}
                <Link
                  href="/terms"
                  className="font-semibold text-cyan-100 underline-offset-4 hover:underline"
                >
                  T&Cs
                </Link>
                .
              </span>
            </label>

            <label className="flex items-start gap-3 text-sm text-slate-200">
              <input
                type="checkbox"
                checked={contactOptIn}
                onChange={(e) => setContactOptIn(e.target.checked)}
                className="mt-1 h-4 w-4 cursor-pointer accent-cyan-400"
              />
              <span>
                I hereby allow Airtrail to contact me regarding travel services
                that may be of interest to me.
              </span>
            </label>
          </div>

          {error && <p className="text-sm text-rose-200">{error}</p>}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full cursor-pointer rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-400/40 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Creating..." : "Create account"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-300">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-cyan-100 underline-offset-4 hover:underline"
          >
            Log in
          </Link>
        </p>
        </div>
      </div>
    </>
  );
}
