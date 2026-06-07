import { Link } from 'react-router-dom'

function DashboardPage({ user, onLogout, isSubmitting }) {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8f1e6_0%,#f5ecde_100%)] px-5 py-8 text-slate-900 sm:px-7 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2rem] border border-stone-700/10 bg-white/80 p-6 shadow-[0_30px_70px_rgba(49,33,18,0.12)] backdrop-blur sm:p-8">
          <div className="flex flex-col gap-4 border-b border-stone-700/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-800">
                Dashboard
              </p>
              <h1 className="mt-2 font-['Avenir_Next','Segoe_UI','Trebuchet_MS',sans-serif] text-4xl tracking-[-0.05em] text-stone-950">
                Welcome, {user?.name}
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-stone-700">
                This is the protected area for authenticated users. Your current session
                is coming from the backend cookie flow, and this route only opens once the
                app confirms you are logged in.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/"
                className="rounded-full border border-emerald-950/15 px-5 py-3 font-medium text-teal-900 transition hover:-translate-y-px hover:bg-emerald-950/5"
              >
                Back home
              </Link>
              <button
                type="button"
                onClick={onLogout}
                disabled={isSubmitting}
                className="rounded-full bg-[linear-gradient(135deg,#163f37,#225a4e)] px-5 py-3 font-medium text-amber-50 shadow-[0_18px_28px_rgba(17,61,52,0.2)] transition hover:-translate-y-px disabled:cursor-wait disabled:opacity-75 disabled:transform-none"
              >
                {isSubmitting ? 'Signing out...' : 'Logout'}
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <section className="rounded-3xl border border-stone-700/10 bg-[linear-gradient(160deg,rgba(255,249,241,0.95),rgba(245,237,225,0.75))] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-800">
                Profile
              </p>
              <div className="mt-5 flex items-center gap-4">
                <div className="grid h-16 w-16 place-items-center rounded-3xl bg-[linear-gradient(135deg,#d46a2a,#9f3f12)] text-2xl font-extrabold text-amber-50">
                  {user?.name?.slice(0, 1)?.toUpperCase() || 'U'}
                </div>
                <div>
                  <h2 className="font-['Avenir_Next','Segoe_UI','Trebuchet_MS',sans-serif] text-2xl text-stone-950">
                    {user?.name}
                  </h2>
                  <p className="mt-1 text-stone-700">{user?.email}</p>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-stone-700/10 bg-stone-950/90 p-6 text-stone-50">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-stone-200/75">
                Session summary
              </p>
              <div className="mt-5 grid gap-3">
                <div className="rounded-2xl bg-white/10 px-4 py-3">
                  Authenticated with signed HTTP-only cookies
                </div>
                <div className="rounded-2xl bg-white/10 px-4 py-3">
                  User ID: {user?.id}
                </div>
                <div className="rounded-2xl bg-white/10 px-4 py-3">
                  Route: <code>/dashboard</code>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}

export default DashboardPage
