import Link from "next/link";

export default function NotFound() {
  return (
    <main className="bg-page flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <div className="bg-card border-border w-full max-w-md space-y-4 rounded-xl border p-8 shadow-md">
        <h1 className="text-brand text-6xl font-bold">404</h1>
        <h2 className="text-text-main text-2xl font-bold">Page Not Found</h2>
        <p className="text-text-muted text-sm font-medium">
          Sorry, we couldn&apos;t find the page you are looking for.
        </p>

        <Link
          href="/dashboard"
          className="bg-brand hover:bg-brand-hover inline-block rounded-full px-6 py-2.5 font-semibold text-white transition"
        >
          Back to Dashboard
        </Link>
      </div>
    </main>
  );
}
