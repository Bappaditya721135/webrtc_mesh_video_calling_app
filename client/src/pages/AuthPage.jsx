import AuthPanel from '../components/AuthPanel.jsx'
import Header from '../components/Header.jsx'

function AuthPage({
  mode,
  form,
  user,
  error,
  notice,
  isSubmitting,
  isBootstrapping,
  onFieldChange,
  onModeChange,
  onSubmit,
  onLogout,
  onAuthAction,
}) {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8f1e6_0%,#f5ecde_100%)] text-slate-900">
      <Header user={user} onAuthAction={onAuthAction || onModeChange} />

      <section className="px-5 py-10 sm:px-7 sm:py-14 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-4xl">
          <AuthPanel
            mode={mode}
            form={form}
            user={user}
            error={error}
            notice={notice}
            isSubmitting={isSubmitting}
            isBootstrapping={isBootstrapping}
            onFieldChange={onFieldChange}
            onModeChange={onModeChange}
            onSubmit={onSubmit}
            onLogout={onLogout}
          />
        </div>
      </section>
    </main>
  )
}

export default AuthPage
