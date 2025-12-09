import Link from "next/link";
import Head from "next/head";

export default function UnauthorizedPage() {
  return (
    <>
      <Head>
        <title>Unauthorized | Airtrail</title>
        <meta name="description" content="Access denied. Please log in." />
      </Head>
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-50">
      <div className="max-w-md rounded-3xl bg-white/5 p-8 text-center ring-1 ring-white/10">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Unauthorized
        </p>
        <h1 className="mt-2 text-2xl font-semibold">Access denied</h1>
        <p className="mt-2 text-sm text-slate-200/80">
          You need to log in to view this page.
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <Link
            href="/login"
            className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-400/40"
          >
            Go to login
          </Link>
          <Link
            href="/"
            className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-50 ring-1 ring-white/15"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
    </>
  );
}
