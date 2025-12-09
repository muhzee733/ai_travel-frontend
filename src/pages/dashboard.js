import { useSession, signOut } from "next-auth/react";
import { withAuth } from "@/lib/withAuth";
import Link from "next/link";
import Head from "next/head";

const trips = [
  {
    destination: "Kyoto, Japan",
    dates: "Mar 18 - Mar 23",
    status: "On track",
    focus: "Culture, food, temples",
  },
  {
    destination: "Lisbon, Portugal",
    dates: "Apr 4 - Apr 8",
    status: "Need hotel",
    focus: "Sunsets, cafes, coastline",
  },
  {
    destination: "Mexico City, MX",
    dates: "Apr 20 - Apr 25",
    status: "Booked",
    focus: "Food crawl, art districts",
  },
];

const stats = [
  { label: "Upcoming trips", value: 3 },
  { label: "Flights synced", value: 5 },
  { label: "Holds expiring", value: 2 },
  { label: "Travelers", value: 4 },
];

function Dashboard() {
  const { data: session } = useSession();

  return (
    <>
      <Head>
        <title>Dashboard | Airtrail</title>
        <meta
          name="description"
          content="View your trips, alerts, and travel stats in Airtrail."
        />
      </Head>
      <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,#38bdf8,transparent_25%),radial-gradient(circle_at_80%_0%,#a78bfa,transparent_25%),radial-gradient(circle_at_50%_80%,#22d3ee,transparent_30%)]" />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Control center
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">
              Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-sm font-semibold text-slate-200 underline-offset-4 hover:underline"
            >
              Back to home
            </Link>
            <button
              className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-400/40 transition hover:-translate-y-0.5 hover:shadow-xl"
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              Sign out
            </button>
          </div>
        </header>

        <section className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Session
          </p>
          <div className="mt-2 text-sm text-slate-200">
            <p>Email: {session?.user?.email || "-"}</p>
            <p>Role: {session?.user?.role || "-"}</p>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10"
            >
              <p className="text-xs uppercase tracking-wide text-slate-400">
                {item.label}
              </p>
              <p className="mt-2 text-2xl font-semibold text-white">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Trips
              </p>
              <h2 className="text-xl font-semibold text-white">
                Upcoming & active
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
              Live sync enabled
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {trips.map((trip) => (
              <div
                key={trip.destination}
                className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    {trip.destination}
                  </h3>
                  <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-100 ring-1 ring-emerald-300/40">
                    {trip.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-200/80">{trip.focus}</p>
                <p className="mt-3 text-xs uppercase tracking-wide text-slate-400">
                  {trip.dates}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Live support
                </p>
                <h3 className="text-lg font-semibold text-white">
                  Today's signals
                </h3>
              </div>
              <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-semibold text-cyan-100 ring-1 ring-cyan-300/40">
                3 alerts
              </span>
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-200/85">
              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                Flight LX 204 gate changed to A12 - we moved your lounge pass.
              </div>
              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                Rain expected Friday in Lisbon; swapped your walking tour for a tile
                workshop.
              </div>
              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                Kyoto stay: late checkout confirmed, airport transfer on file.
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-slate-900 p-5 ring-1 ring-white/10">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
              Snapshot
            </p>
            <h3 className="mt-1 text-lg font-semibold text-white">
              Travel health
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex items-center justify-between text-sm font-semibold text-white">
                <span>Plan confidence</span>
                <span>91%</span>
              </div>
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div className="absolute inset-y-0 left-0 w-[91%] bg-gradient-to-r from-cyan-400 to-indigo-400" />
              </div>
              <p className="text-xs text-slate-300">
                Bookings verified, transfers scheduled, 1 hold expiring in 48h.
              </p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-slate-100">
              <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
                <p className="text-xs uppercase tracking-wide text-slate-300">
                  Wallet
                </p>
                <p className="mt-2 text-lg font-semibold">$1,240</p>
                <p className="text-xs text-slate-300">Credits + reimbursements</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
                <p className="text-xs uppercase tracking-wide text-slate-300">
                  Loyalty
                </p>
                <p className="mt-2 text-lg font-semibold">Gold</p>
                <p className="text-xs text-slate-300">Unlocking lounge access</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
    </>
  );
}

export default withAuth(Dashboard);
