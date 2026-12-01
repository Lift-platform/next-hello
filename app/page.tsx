export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-zinc-950 px-6 text-center text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl"
      />

      <div className="relative mb-6 flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
        <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
        Powered by Lift
      </div>

      <h1 className="relative text-5xl font-bold tracking-tight sm:text-7xl">
        Hello from{" "}
        <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Lift
        </span>{" "}
        <span className="inline-block animate-bounce">👋</span>
      </h1>

      <p className="relative mt-6 max-w-lg text-lg text-zinc-400">
        Your application is running. Built with Next.js and deployed with Lift.v1
      </p>

      <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3 text-sm">
        <span className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-zinc-300">
          ⚡ Fast
        </span>
        <span className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-zinc-300">
          🚀 Deployed
        </span>
        <span className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-zinc-300">
          ✨ Ready to build
        </span>
      </div>
    </main>
  );
}
