export default function AboutPage() {
    return (
        <main className="min-h-screen p-4 max-w-3xl mx-auto">
            <h1 className="text-2xl font-semibold mb-3">About</h1>
            <p className="mb-2">
                This is a simple Next.js app for CS 391. It calls a server route that talks to the Harvard Art Museums API.
                The API key is stored in <code>.env.local</code> and only used on the server.
            </p>
            <p className="text-sm text-gray-600 opacity-80">
                Built using Next.js and Tailwind
            </p>
        </main>
    );
}
