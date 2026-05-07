import Link from "next/link";

export default function RootPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <section className="space-y-6">
            <span className="inline-flex rounded-full bg-sky-500/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">
              AI-powered SaaS
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Build, share, and manage AI media workflows with confidence.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              A refined dashboard experience for video uploads, social sharing, and asset management — designed for speed, clarity, and professional results.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="/home" className="inline-flex items-center justify-center rounded-full bg-sky-400 px-6 py-3 text-base font-semibold text-slate-950 shadow-xl shadow-sky-500/20 transition hover:bg-sky-300">
                View dashboard
              </Link>
              <Link href="/sign-up" className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 px-6 py-3 text-base font-semibold text-white transition hover:border-slate-500 hover:bg-slate-800">
                Create account
              </Link>
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
            <div className="space-y-6">
              <div className="rounded-3xl bg-slate-950/80 p-6 shadow-inner shadow-slate-950/20">
                <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Workspace snapshot</p>
                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between rounded-2xl bg-slate-900/90 px-4 py-3">
                    <span className="text-sm text-slate-300">Total uploads</span>
                    <strong className="text-lg text-white">128</strong>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-900/90 px-4 py-3">
                    <span className="text-sm text-slate-300">Active campaigns</span>
                    <strong className="text-lg text-white">24</strong>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-900/90 px-4 py-3">
                    <span className="text-sm text-slate-300">Recent downloads</span>
                    <strong className="text-lg text-white">76</strong>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <h2 className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300">Video upload</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-300">Fast drag-and-drop uploading with size validation and polished form controls.</p>
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <h2 className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300">Social sharing</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-300">Create platform-ready assets in multiple formats and download them instantly.</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 text-center shadow-xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Professional</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Designed for teams</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">A UI built for collaboration, productivity, and fast iterations.</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 text-center shadow-xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Reliable</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Secure access</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">Clerk authentication provides secure sign-in and sign-up flows.</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 text-center shadow-xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Responsive</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Mobile-ready</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">All pages adapt cleanly to mobile, tablet, and desktop views.</p>
          </div>
        </section>
      </div>
    </div>
  )
}
