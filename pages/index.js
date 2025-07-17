export default function Home() {
  return (
    <main className="p-6 min-h-screen bg-gray-950 text-green-300 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">🌐 Welcome to LINQ2</h1>
      <p className="mt-4 text-lg">An AI Platform by #MrGGTP — Built From Truth.</p>
      <div className="mt-6 flex gap-4">
        <a href="/trial" className="px-6 py-3 bg-green-600 text-black font-bold rounded hover:bg-green-400 transition">Start Free Trial</a>
        <a href="/paywall" className="px-6 py-3 border border-green-500 rounded hover:bg-green-800 transition">Login & Subscribe</a>
      </div>
    </main>
  );
}
