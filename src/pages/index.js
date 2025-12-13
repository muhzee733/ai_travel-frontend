import { useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import { useRouter } from "next/router";
import Link from "next/link";
import Head from "next/head";

const stats = [
  { label: "Trips planned", value: "1,248" },
  { label: "Cities explored", value: "87" },
  { label: "Avg. savings", value: "22%" },
];

const highlights = [
  {
    title: "AI itineraries",
    desc: "Tailored day-by-day plans that adjust to your pace and weather.",
  },
  {
    title: "Instant booking",
    desc: "Flights, stays, and experiences in one streamlined checkout.",
  },
  {
    title: "Travel guard",
    desc: "Live alerts, rebooking help, and on-trip messaging when things shift.",
  },
];

const featuredTrips = [
  {
    city: "Kyoto",
    vibe: "Temples, tea, and night markets",
    duration: "5 days",
    temp: "18°C",
  },
  {
    city: "Lisbon",
    vibe: "Atlântico sunsets and pastel rooftops",
    duration: "4 days",
    temp: "21°C",
  },
  {
    city: "Mexico City",
    vibe: "Street food, murals, mezcal tastings",
    duration: "6 days",
    temp: "24°C",
  },
];

export default function Home() {
  const { data: session } = useSession();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
      callbackUrl: "/dashboard",
    });
    setAuthLoading(false);

    if (result?.error) {
      setAuthError("Check your email/password and try again.");
      return;
    }

    if (result?.url) {
      router.push(result.url);
    }
  };

  return (
    <>
      <Head>
        <title>Airtrail | AI Travel Desk</title>
        <meta
          name="description"
          content="Plan, book, and manage trips with AI-powered itineraries and live travel support."
        />
      </Head>
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,#38bdf8,transparent_25%),radial-gradient(circle_at_80%_0%,#a78bfa,transparent_25%),radial-gradient(circle_at_50%_80%,#22d3ee,transparent_30%)]" />
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/30">
            ✈️
          </span>
          <span>Airtrail</span>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-slate-200/80 sm:flex">
          <a className="hover:text-white" href="#how">
            How it works
          </a>
          <a className="hover:text-white" href="#trips">
            Featured
          </a>
          <Link className="hover:text-white" href="/dashboard">
            Dashboard
          </Link>
        </nav>
        <div className="flex items-center gap-3 text-sm">
          {session?.user ? (
            <>
              <span className="hidden text-slate-200 sm:inline">
                {session.user.email || "Signed in"}
              </span>
              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="rounded-full bg-white px-4 py-2 font-semibold text-slate-900 shadow-lg shadow-cyan-400/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-400/40"
              >
                Sign out
              </button>
            </>
          ) : (
            <button
              onClick={() => router.push("#login")}
              className="rounded-full bg-white px-4 py-2 font-semibold text-slate-900 shadow-lg shadow-cyan-400/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-400/40"
            >
              Sign in
            </button>
          )}
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-16 pt-8">
        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-6">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-100 ring-1 ring-white/15">
              Smarter journeys, zero overwhelm
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Your AI travel desk for planning, booking, and on-trip support.
            </h1>
            <p className="max-w-2xl text-lg text-slate-200/80">
              Build effortless itineraries, sync bookings, and get real-time
              assistance when plans change. Designed for travelers who want
              clarity, not chaos.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/dashboard"
                className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-400/40 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Open dashboard
              </Link>
              <a
                href="#trips"
                className="text-sm font-semibold text-slate-100 underline-offset-4 hover:underline"
              >
                Explore sample trips
              </a>
            </div>
            <div className="grid grid-cols-3 gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 sm:max-w-xl">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 rounded-xl bg-white/5 p-3 text-center ring-1 ring-white/5"
                >
                  <span className="text-xl font-semibold text-white">
                    {item.value}
                  </span>
                  <span className="text-xs uppercase tracking-wide text-slate-300">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
            <div
              id="login"
              className="max-w-xl rounded-2xl bg-white/5 p-5 ring-1 ring-white/10"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Sign in
                  </p>
                  <h3 className="text-lg font-semibold text-white">
                    Sync your trips
                  </h3>
                </div>
                {session?.user && (
                  <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-100 ring-1 ring-emerald-300/40">
                    Signed in
                  </span>
                )}
              </div>
              <form className="mt-4 space-y-3" onSubmit={handleSignIn}>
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
                {authError ? (
                  <p className="text-sm text-rose-200">{authError}</p>
                ) : (
                  <p className="text-xs text-slate-300">
                    Use your account email/password from the backend.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={authLoading || !!session?.user}
                  className="w-full rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-400/40 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {session?.user
                    ? "Signed in"
                    : authLoading
                      ? "Signing in..."
                      : "Sign in and open dashboard"}
                </button>
              </form>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-1 ring-1 ring-white/10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.25),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(167,139,250,0.2),transparent_30%)]" />
            <div className="relative flex h-full flex-col gap-4 rounded-[22px] bg-slate-950/70 p-6 backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Live route
                  </p>
                  <h3 className="text-lg font-semibold">Singapore → Bali</h3>
                  <p className="text-sm text-slate-300">
                    Departing today · Auto check-in enabled
                  </p>
                </div>
                <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-300/40">
                  On time
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <p className="text-xs text-slate-400">Accommodation</p>
                  <p className="text-base font-semibold text-white">
                    Uluwatu Cliff Suites
                  </p>
                  <p className="text-sm text-slate-300">Check-in: 3:00 PM</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <p className="text-xs text-slate-400">Concierge</p>
                  <p className="text-base font-semibold text-white">
                    Surf gear delivered
                  </p>
                  <p className="text-sm text-slate-300">Reserved for 6:30 AM</p>
                </div>
              </div>
              <div className="flex flex-col gap-2 rounded-2xl bg-gradient-to-r from-cyan-500/15 to-indigo-500/15 p-4 ring-1 ring-white/10">
                <div className="flex items-center justify-between text-sm font-semibold text-white">
                  <span>Plan health</span>
                  <span>92%</span>
                </div>
                <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="absolute inset-y-0 left-0 w-[92%] bg-gradient-to-r from-cyan-400 to-indigo-400" />
                </div>
                <p className="text-xs text-slate-300">
                  Flights synced, hotel confirmed, restaurant holds added.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/10"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg">
                •
              </div>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-200/80">
                {item.desc}
              </p>
            </div>
          ))}
        </section>

        <section id="trips" className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Curated for you
              </p>
              <h2 className="text-2xl font-semibold text-white">
                Featured sample trips
              </h2>
            </div>
            <Link
              href="/dashboard"
              className="text-sm font-semibold text-cyan-200 underline-offset-4 hover:underline"
            >
              View in dashboard
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTrips.map((trip) => (
              <div
                key={trip.city}
                className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    {trip.city}
                  </h3>
                  <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-semibold text-cyan-100 ring-1 ring-cyan-400/30">
                    {trip.duration}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-200/80">{trip.vibe}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
                  <span>Weather guide</span>
                  <span className="font-semibold text-white">{trip.temp}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
    </>
  );
}
