export default function Loading() {
  return (
    <main className="min-h-screen bg-black p-6">
      <div className="animate-pulse space-y-4">
        <div className="h-24 bg-zinc-800 rounded-2xl"></div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className="h-40 bg-zinc-800 rounded-2xl"></div>
          <div className="h-40 bg-zinc-800 rounded-2xl"></div>
          <div className="h-40 bg-zinc-800 rounded-2xl"></div>
        </div>
      </div>
    </main>
  );
}