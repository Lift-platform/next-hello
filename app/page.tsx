import MissingEvalWidget from '@lift/eval-missing-package';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-center text-white">
      <div className="mb-6 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
        Powered by Lift
      </div>

      <MissingEvalWidget />
      <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
        Hello from Lift 👋
      </h1>

      <p className="mt-6 max-w-lg text-lg text-zinc-400">
        Your application is running. Built with Next.js and deployed with Lift.v1
      </p>
    </main>
  );
}
