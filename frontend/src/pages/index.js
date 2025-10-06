import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-6 py-6 flex justify-between items-center">
          <h1 className="text-xl font-semibold">IdeaBoard</h1>
          <nav>
            <Link
              href="/app"
              className="px-4 py-2 bg-indigo-600 text-white rounded"
            >
              Open App
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 container mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold mb-4">
            Capture & Amplify Ideas — Instantly
          </h2>
          <p className="text-lg mb-6">
            A lightweight anonymous idea board to collect and surface the best
            thoughts from your team or community — no sign-ins, just ideas.
          </p>
          <Link
            href="/app"
            className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-md"
          >
            Try the Idea Board
          </Link>
        </div>

        <div className="md:w-1/2">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="font-semibold mb-3">Why IdeaBoard?</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="font-bold">Simple.</span> No accounts, no
                friction.
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold">Open.</span> Ideas are visible to
                everyone in real-time.
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold">Focused.</span> 280-character limit
                keeps ideas sharp.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-6">
          <h3 className="text-2xl font-semibold mb-6">Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
              <h4 className="font-semibold mb-2">Anonymous input</h4>
              <p>Share ideas without signing up — perfect for rapid brainstorming.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
              <h4 className="font-semibold mb-2">Upvotes</h4>
              <p>Democratize attention by upvoting the most popular ideas.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
              <h4 className="font-semibold mb-2">Portable</h4>
              <p>Run it locally, in a container, or deploy to your cloud provider.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-700 text-white py-6">
        <div className="container mx-auto px-6 text-center">
          Made with care — IdeaBoard
        </div>
      </footer>
    </main>
  );
}
