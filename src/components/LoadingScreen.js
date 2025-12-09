export function LoadingScreen({ message = "Loading..." }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-100">
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-white/5 px-6 py-5 ring-1 ring-white/10">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
        <p className="text-sm text-slate-200">{message}</p>
      </div>
    </div>
  );
}
