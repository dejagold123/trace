'use client';

export default function DashboardPage() {
  return (
    <div className="py-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-trace-900 mb-2">Welcome to TRACE</h1>
        <p className="text-trace-600 text-lg">Your internet has a memory. So should you.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Memory Feature */}
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-trace-600">
          <h2 className="text-xl font-semibold text-trace-900 mb-2">Memory</h2>
          <p className="text-trace-600 mb-4">
            Capture and remember everything you research online.
          </p>
          <a href="/dashboard/search" className="text-trace-600 font-medium hover:text-trace-700">
            Start Searching →
          </a>
        </div>

        {/* Footprint Feature */}
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-trace-500">
          <h2 className="text-xl font-semibold text-trace-900 mb-2">Footprint</h2>
          <p className="text-trace-600 mb-4">
            Understand your public digital presence and exposures.
          </p>
          <a href="/dashboard/footprint" className="text-trace-600 font-medium hover:text-trace-700">
            Scan Footprint →
          </a>
        </div>

        {/* Projects Feature */}
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-trace-400">
          <h2 className="text-xl font-semibold text-trace-900 mb-2">Projects</h2>
          <p className="text-trace-600 mb-4">
            Organize your research into focused projects.
          </p>
          <a href="/dashboard/projects" className="text-trace-600 font-medium hover:text-trace-700">
            View Projects →
          </a>
        </div>
      </div>

      {/* Getting Started */}
      <div className="mt-12 bg-trace-50 border border-trace-200 rounded-lg p-8">
        <h3 className="text-2xl font-semibold text-trace-900 mb-4">Getting Started</h3>
        <ol className="space-y-3 text-trace-700">
          <li>1. Install the TRACE browser extension</li>
          <li>2. Start capturing pages you research</li>
          <li>3. Search your memory with natural language</li>
          <li>4. Organize findings into projects</li>
          <li>5. Scan your digital footprint</li>
        </ol>
      </div>
    </div>
  );
}
