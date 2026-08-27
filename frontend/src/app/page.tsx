export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-trace-900 to-trace-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-20">
          <h1 className="text-6xl font-bold mb-4">TRACE</h1>
          <p className="text-2xl text-trace-300 mb-8">
            Your internet has a memory. So should you.
          </p>
          <a
            href="/dashboard"
            className="inline-block bg-trace-500 hover:bg-trace-600 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Enter TRACE
          </a>
        </div>
      </div>
    </main>
  );
}
