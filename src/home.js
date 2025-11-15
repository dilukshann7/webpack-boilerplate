export function Home() {
  return `
    <main class="container mx-auto px-6 py-12">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-4xl font-bold text-gray-800 mb-6">Welcome! 👋</h2>
        <div class="bg-white shadow-md rounded-lg p-8 mb-8">
          <p class="text-gray-600 text-lg mb-4">
            This is a modern Webpack 5 boilerplate with Tailwind CSS v4 integration.
          </p>
          <p class="text-gray-600 mb-6">
            Start building your application by editing the files in the <code class="bg-gray-100 px-2 py-1 rounded">src/</code> directory.
          </p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 class="text-xl font-semibold text-gray-800 mb-2">⚡ Fast</h3>
              <p class="text-gray-600 text-sm">Hot Module Replacement for instant updates</p>
            </div>
            <div class="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 class="text-xl font-semibold text-gray-800 mb-2">🎨 Styled</h3>
              <p class="text-gray-600 text-sm">Tailwind CSS v4 for modern styling</p>
            </div>
            <div class="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 class="text-xl font-semibold text-gray-800 mb-2">📦 Optimized</h3>
              <p class="text-gray-600 text-sm">Production-ready build configuration</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  `;
}
