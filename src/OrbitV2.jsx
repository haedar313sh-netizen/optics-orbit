import { useState } from 'react'
import './OrbitV2.css'

const icons = [
  'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  'M12 3l2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3Z',
  'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z M7 12h3l1.5-4 2 8 1.5-4h2',
  'M9 3h6 M10 3v6.5L4.5 19a1.5 1.5 0 0 0 1.3 2.2h12.4a1.5 1.5 0 0 0 1.3-2.2L14 9.5V3 M7.5 14h9',
]
const cardStyles = ['card-optics', 'card-laser', 'card-radiology', 'card-lab']
const sun = 'M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83 M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'
const moon = 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'

function Icon({ path, size = 24 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  )
}

export function OrbitV2Shell({ children, homeHref, language = 'ar', onLanguageChange }) {
  const en = language === 'en'
  const [dark, setDark] = useState(() => localStorage.getItem('orbit-appearance') === 'dark')

  function toggleTheme() {
    const next = !dark
    localStorage.setItem('orbit-appearance', next ? 'dark' : 'light')
    setDark(next)
  }

  return (
    <div className="orbit-v2 orbit-desktop-content" lang={language} dir={en ? 'ltr' : 'rtl'} data-theme={dark ? 'dark' : 'light'}
      style={{position: 'fixed', inset: 0, overflow: 'auto'}}>
      <div className="ambient-bg" aria-hidden="true">
        <div className="blob blob-1" /><div className="blob blob-2" /><div className="blob blob-3" />
      </div>
      <header className="v2-header">
        <a href={homeHref} className="brand">
          <div className="brand-logo"><Icon path={sun} /></div>
          <div className="brand-text">
            <h1 className="en-font">OPTICS ORBIT</h1>
            <span>{en ? 'Medical Simulation and University Education' : 'منصة المحاكاة الطبية والتعليم الجامعي'}</span>
          </div>
        </a>
        <div className="nav-actions">
          <a href={homeHref} className="nav-btn">
            <Icon size={18} path="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10" />
            <span>{en ? 'Home' : 'الرئيسية'}</span>
          </a>
          {onLanguageChange && (
            <select className="nav-btn" aria-label={en ? 'Language' : 'اللغة'} value={language}
              onChange={event => onLanguageChange(event.target.value)}>
              <option value="ar" lang="ar">العربية</option>
              <option value="en" lang="en">English</option>
            </select>
          )}
          <button type="button" className="nav-btn" aria-label={en ? 'Dark mode' : 'المظهر الداكن'}
            aria-pressed={dark} onClick={toggleTheme}>
            <Icon size={20} path={dark ? moon : sun} />
            <span>{dark ? (en ? 'Night' : 'ليلي') : (en ? 'Day' : 'نهاري')}</span>
          </button>
        </div>
      </header>
      {children}
      <footer className="v2-footer"><p className="en-font">OPTICS ORBIT © 2026 — {en ? 'Medical Simulation and University Education' : 'منصة المحاكاة الطبية والتعليم الجامعي'}</p></footer>
    </div>
  )
}

export function OrbitV2Home({ departments, onOpen, language = 'ar' }) {
  const english = language === 'en'
  return (
    <main className="v2-home-content">
      <section className="hero-section">
        <div className="pill-badge">
          <Icon size={16} path="M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5" />
          <span>{english ? 'Interactive learning' : 'بيئة تعليمية تفاعلية متكاملة'}</span>
        </div>
        <h2>{english ? 'Choose a department' : 'اختر القسم الدراسي'}</h2>
        <p>{english ? 'Explore virtual labs and course materials to build practical skills in the medical disciplines.' : 'استكشف المختبرات الافتراضية والمناهج الدراسية المصممة خصيصاً لتعزيز مهاراتك التطبيقية في التخصصات الطبية.'}</p>
      </section>
      <section className="departments-grid" aria-label={english ? 'Departments' : 'الأقسام الدراسية'}>
        {departments.map(({name, en}, index) => (
          <button type="button" key={name} className={'dept-card ' + cardStyles[index]} onClick={() => onOpen(index)}>
            <span className="icon-wrapper"><Icon size={32} path={icons[index]} /></span>
            <span className="dept-title-ar">{english ? en : name}</span>
            <span className="dept-title-en en-font" lang={english ? 'ar' : 'en'}>{english ? name : en}</span>
            <span className="stages-badge">{english ? '4 academic stages' : '4 مراحل دراسية'} <Icon size={14} path="M15 18 9 12l6-6" /></span>
          </button>
        ))}
      </section>
    </main>
  )
}
