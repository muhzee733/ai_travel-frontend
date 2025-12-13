import { Component } from "react";
import Link from "next/link";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-50">
          <div className="max-w-md rounded-3xl bg-white/5 p-8 text-center ring-1 ring-white/10">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Something went wrong
            </p>
            <h1 className="mt-2 text-2xl font-semibold">We hit a snag</h1>
            <p className="mt-2 text-sm text-slate-200/80">
              Please refresh the page or return to the dashboard.
            </p>
            <div className="mt-4 flex justify-center gap-3 text-sm font-semibold">
              <Link
                href="/dashboard"
                className="rounded-full bg-cyan-400 px-4 py-2 text-slate-900 shadow-lg shadow-cyan-400/40"
              >
                Go to dashboard
              </Link>
              <Link
                href="/"
                className="rounded-full bg-white/10 px-4 py-2 text-slate-50 ring-1 ring-white/15"
              >
                Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
