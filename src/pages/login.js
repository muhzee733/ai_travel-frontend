import { useState } from "react";
import { useRouter } from "next/router";
import { signIn, useSession } from "next-auth/react";
import Link from "next/link";
import { useLoginMutation } from "@/lib/apiSlice";
import { formatApiError } from "@/lib/errorUtils";

export default function LoginPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [login] = useLoginMutation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const callbackUrl = router.query.callbackUrl || "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Pre-flight via RTK Query to surface backend error messages
    const preflight = await login({ email, password });
    if ("error" in preflight) {
      setLoading(false);
      setError(formatApiError(preflight.error?.data?.error || preflight.error));
      return;
    }

    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
      callbackUrl,
    });
    setLoading(false);

    if (result?.error) {
      setError("Invalid credentials. Try again.");
      return;
    }
    router.push(result?.url || "/dashboard");
  };

  if (session?.user) {
    router.push("/dashboard");
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-50">
      <div className="w-full max-w-md rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Access
          </p>
          <h1 className="text-2xl font-semibold">Log in to Airtrail</h1>
          <p className="text-sm text-slate-300">
            Use your email and password from the backend auth.
          </p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-400 focus:border-cyan-400/60"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-400 focus:border-cyan-400/60"
            required
          />
          {error && <p className="text-sm text-rose-200">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-400/40 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-300">
          Need an account?{" "}
          <Link
            href="/signup"
            className="font-semibold text-cyan-100 underline-offset-4 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
