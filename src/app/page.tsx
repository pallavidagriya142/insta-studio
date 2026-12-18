// Welcome page (Step 1 of Phase 1).
// For now it only shows the app name and a short line about what it does.
// The "Get started" button is a placeholder; phone login comes in Step 5.

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
      <div className="w-full max-w-sm">
        {/* App name (a placeholder until the final name is chosen) */}
        <h1 className="text-4xl font-bold text-brand">Dukaan Studio</h1>

        <p className="mt-4 text-lg leading-relaxed text-stone-700">
          Model photos and reels for your shop, made with AI.
        </p>

        {/* Big, easy-to-tap button. It does nothing yet. */}
        <button
          type="button"
          disabled
          className="mt-10 h-14 w-full rounded-2xl bg-brand text-lg font-semibold text-white opacity-60"
        >
          Get started (coming soon)
        </button>

        <p className="mt-6 text-sm text-stone-500">Step 1 test page</p>
      </div>
    </main>
  );
}
