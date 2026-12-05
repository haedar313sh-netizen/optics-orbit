import './OrbitLanding.css'

const artwork = [
  <><path d="M8 40Q50 4 92 40Q50 76 8 40Z" /><circle className="a" cx="50" cy="40" r="15" /><circle className="f" cx="50" cy="40" r="5.5" /></>,
  <><path className="a" d="M6 40H44" /><circle className="f" cx="54" cy="40" r="6" /><path d="M54 22v8M54 50v8M72 40h-8M67 27l-5 5M67 53l-5-5M41 27l5 5M41 53l5-5M78 30l14 10-14 10" /></>,
  <><path d="M14 62A36 36 0 0 1 86 62" /><path className="a" d="M26 62A24 24 0 0 1 74 62" /><path d="M38 62A12 12 0 0 1 62 62" /><rect className="a" x="44" y="62" width="12" height="12" rx="2" /></>,
  <><path d="M42 8h16M45 8v24L24 64Q20 72 29 72H71Q80 72 76 64L55 32V8" /><path className="a" d="M33 54H67" /><circle className="f" cx="50" cy="62" r="3" /></>,
]

export function DesktopNotice() {
  return (
    <main className="orbit-desktop-notice" dir="rtl">
      <div>
        <h1>هذه المنصة مخصصة لشاشات الحاسوب</h1>
        <p>افتحها من حاسوب لمشاهدة كل الأقسام والإعدادات معاً.</p>
        <p lang="en">This platform is designed for desktop screens.</p>
      </div>
    </main>
  )
}

export default function OrbitLanding({ departments, routeLink, simulationLink }) {
  return (
    <main className="orbit-landing" dir="rtl">
      <header className="hero">
        <div className="bw l" aria-hidden="true"><div className="b" /></div>
        <div className="bw r" aria-hidden="true"><div className="b" /></div>
        <a className="home" href={routeLink([])}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" />
          </svg>
          الرئيسية
        </a>
        <h1>منصة المحاكاة الطبية والتعليم الجامعي</h1>
        <p className="sub" lang="en">Medical Simulation and University Education</p>
        <h2 id="orbit-departments">اختر القسم الدراسي</h2>
      </header>
      <section className="row" aria-labelledby="orbit-departments">
        {departments.map(({name, en}, index) => (
          <div className="slide-wrap" key={name}>
            {index === 0 && <a className="live" href={simulationLink}>محاكاة السينوبتوفور</a>}
            <a className="slide" href={routeLink([index])}>
              <div className="spec" aria-hidden="true"><svg viewBox="0 0 100 80">{artwork[index]}</svg></div>
              <div className="stages" aria-hidden="true"><i /><i /><i /><i /></div>
              <div className="lbl"><b>{name}</b><span lang="en">{en}</span><small>4 مراحل دراسية</small></div>
            </a>
          </div>
        ))}
      </section>
      <div className="rail" aria-hidden="true" />
      <footer>© 2026</footer>
    </main>
  )
}
