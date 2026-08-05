export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-cyan-400">
            Healenium
          </h1>

          <nav className="hidden gap-8 md:flex">
            <a href="#features" className="hover:text-cyan-400">
              Features
            </a>

            <a href="#architecture" className="hover:text-cyan-400">
              Architecture
            </a>

            <a href="#hosting" className="hover:text-cyan-400">
              Hosting
            </a>
          </nav>

          <button className="rounded-2xl bg-cyan-500 px-5 py-2 font-semibold text-black hover:bg-cyan-400">
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 inline-block rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-1 text-sm text-cyan-300">
              AI Powered Automation
            </p>

            <h2 className="text-5xl font-black leading-tight md:text-6xl">
              Self-Healing Test Automation with Healenium
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Reduce flaky Selenium tests using AI-powered self-healing locators.
              Improve automation stability and reduce maintenance effort.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="rounded-2xl bg-cyan-500 px-6 py-3 font-semibold text-black hover:bg-cyan-400">
                Explore Features
              </button>

              <button className="rounded-2xl border border-slate-700 px-6 py-3 font-semibold hover:border-cyan-400 hover:text-cyan-400">
                Documentation
              </button>
            </div>
          </div>

          {/* Code Card */}
          <div>
            <div className="rounded-[32px] border border-slate-800 bg-slate-900 p-6 shadow-2xl">
              <div className="mb-6 flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-red-500"></div>
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
              </div>

              <pre className="overflow-auto rounded-2xl bg-black p-5 text-sm text-cyan-300">
{`@Test
public void loginTest() {

   driver.findElement(By.id("loginBtn")).click();

   // Healenium heals broken locators automatically
}`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <div className="mb-14 text-center">
          <h3 className="text-4xl font-bold">
            Key Features
          </h3>

          <p className="mt-4 text-slate-400">
            Enterprise-grade Selenium automation support.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-8">
            <h4 className="text-2xl font-bold">
              Self-Healing Locators
            </h4>

            <p className="mt-4 text-slate-400">
              Automatically recover broken locators without manual changes.
            </p>
          </div>

          <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-8">
            <h4 className="text-2xl font-bold">
              Selenium Integration
            </h4>

            <p className="mt-4 text-slate-400">
              Easily integrate with existing Selenium frameworks.
            </p>
          </div>

          <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-8">
            <h4 className="text-2xl font-bold">
              Detailed Reports
            </h4>

            <p className="mt-4 text-slate-400">
              Analyze healed locators and automation stability.
            </p>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section
        id="architecture"
        className="bg-slate-900/60 px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <h3 className="text-4xl font-bold">
              Healenium Architecture setup new
            </h3>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              "Selenium Tests",
              "Healenium Proxy",
              "Backend Service",
              "PostgreSQL",
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-[28px] border border-slate-800 bg-slate-950 p-8 text-center"
              >
                <div className="mx-auto mb-5 h-16 w-16 rounded-full bg-cyan-500/20"></div>

                <h4 className="text-xl font-bold">
                  {item}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hosting */}
      <section
        id="hosting"
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <div className="mb-14 text-center">
          <h3 className="text-4xl font-bold">
            Deployment
          </h3>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-8">
            <h4 className="text-2xl font-bold text-cyan-400">
              Vercel Hosting
            </h4>

            <ol className="mt-6 list-decimal space-y-4 pl-6 text-slate-300">
              <li>Push code to GitHub</li>
              <li>Import project into Vercel</li>
              <li>Click Deploy</li>
              <li>Website goes live instantly</li>
            </ol>
          </div>

          <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-8">
            <h4 className="text-2xl font-bold text-cyan-400">
              Netlify Hosting
            </h4>

            <ol className="mt-6 list-decimal space-y-4 pl-6 text-slate-300">
              <li>Run npm run build</li>
              <li>Upload dist folder</li>
              <li>Enable custom domain</li>
              <li>Enable HTTPS</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <h4 className="text-2xl font-bold text-cyan-400">
              Healenium
            </h4>

            <p className="mt-2 text-slate-400">
              AI-powered Selenium self-healing solution.
            </p>
          </div>

          <div className="flex gap-6 text-slate-400">
            <a href="#">GitHub</a>
            <a href="#">Docs</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}