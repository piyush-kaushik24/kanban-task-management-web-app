"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ reset }: ErrorProps) {
  return (
    <main className="bg-page flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <div className="bg-card border-border w-full max-w-md space-y-4 rounded-xl border p-8 shadow-md">
        <h2 className="text-danger text-2xl font-bold">
          Something went wrong!
        </h2>
        <p className="text-text-muted text-sm font-medium">
          An unexpected error occurred while loading this page.
        </p>

        <div className="flex justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="bg-brand hover:bg-brand-hover rounded-full px-6 py-2.5 font-semibold text-white transition"
          >
            Try Again
          </button>
        </div>
      </div>
    </main>
  );
}
