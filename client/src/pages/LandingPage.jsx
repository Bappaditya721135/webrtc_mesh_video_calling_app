import Header from '../components/Header.jsx'
import LandingHero from '../components/LandingHero.jsx'

function LandingPage({
  user,
  onAuthAction,
}) {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8f1e6_0%,#f5ecde_100%)] text-slate-900">
      <Header user={user} onAuthAction={onAuthAction} />
      <LandingHero
        user={user}
        onPrimaryAction={onAuthAction}
        onSecondaryAction={onAuthAction}
      />
    </main>
  )
}

export default LandingPage
