import Link from "next/link";
import Head from "next/head";

export default function ForgotPassword() {
  return (
    <>
      <Head>
        <title>Forgot Password | Airtrail</title>
        <meta
          name="description"
          content="Reset your Airtrail password (coming soon)."
        />
      </Head>
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-50">
      <div className="w-full max-w-md rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Forgot password
          </p>
          <h1 className="text-2xl font-semibold">Reset your password</h1>
          <p className="text-sm text-slate-300">
            This is a placeholder page. We’ll wire email reset flow later.
          </p>
        </div>
        <form className="space-y-4">
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full cursor-text rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-400 focus:border-cyan-400/60"
            required
          />
          <button
            type="button"
            className="w-full cursor-pointer rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-400/40 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Send reset link (coming soon)
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-300">
          Remembered it?{" "}
          <Link
            href="/login"
            className="font-semibold text-cyan-100 underline-offset-4 hover:underline"
          >
            Go back to login
          </Link>
        </p>
      </div>
    </div>
    </>
  );
}
