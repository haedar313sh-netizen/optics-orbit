import { useState, useSyncExternalStore } from 'react'
import { DesktopNotice } from './OrbitLanding.jsx'
import { OrbitV2Home, OrbitV2Shell } from './OrbitV2.jsx'

const departments = [
  { name: 'تقنيات البصريات', en: 'Optics Techniques', icon: '👁️', color: '#38bdf8' },
  { name: 'التجميل والليزر', en: 'Cosmetology & Laser', icon: '✨', color: '#c084fc' },
  { name: 'الأشعة والسونار', en: 'Radiology & Sonography', icon: '🩻', color: '#34d399' },
  { name: 'تقنيات المختبرات الطبية', en: 'Medical Laboratory', icon: '🔬', color: '#fbbf24' }
]

const stages = [
  'المرحلة الأولى',
  'المرحلة الثانية',
  'المرحلة الثالثة',
  'المرحلة الرابعة'
]

const curriculum = [
  [
    [
      'تشريح الرأس والرقبة',
      'مبادئ الكيمياء',
      'الفيزياء الطبية والبصرية 1',
      'الأحياء 1',
      'مبادئ الحاسوب 1',
      'حقوق الإنسان والديمقراطية',
      'اللغة الإنجليزية'
    ],
    [
      'تشريح العين',
      'الكيمياء الحياتية',
      'الفيزياء الطبية والبصرية 2',
      'الأحياء 2',
      'مبادئ الحاسوب 2',
      'اللغة العربية'
    ]
  ],
  [
    [
      'فسلجة العين والرؤيا 1',
      'الأجهزة البصرية 1',
      'الصحة العينية 1',
      'أخطاء الانكسار 1',
      'التطبيقات الإحصائية 1',
      'المصطلحات الطبية',
      'جرائم نظام البعث في العراق'
    ],
    [
      'فسلجة العين والرؤيا 2',
      'الأجهزة البصرية 2',
      'الصحة العينية 2',
      'أخطاء الانكسار 2',
      'التطبيقات الإحصائية 2',
      'أدوية',
      'الليزر في طب العيون',
      'اللغة العربية'
    ]
  ],
  [
    [
      'مشاكل العين في الاضطرابات الجهازية 1',
      'النظارات الطبية 1',
      'الحول 1',
      'أخطاء الانكسار 3',
      'الأجهزة البصرية 3',
      'علاج أمراض العين بالليزر',
      'تطبيقات الحاسبة 1'
    ],
    [
      'مشاكل العين في الاضطرابات الجهازية 2',
      'النظارات الطبية 2',
      'الحول 2',
      'أخطاء الانكسار 4',
      'الأجهزة البصرية 4',
      'تطبيقات الحاسبة 2',
      'طرق بحث'
    ]
  ],
  [
    [
      'أمراض العين 1',
      'الحول 3',
      'الورشة 1',
      'النظارات والعدسات اللاصقة 1',
      'البدائل العينية 1',
      'أشعة وسونار العين',
      'طب عيون الأطفال'
    ],
    [
      'أمراض العين 2',
      'الحول 4',
      'النظارات والعدسات اللاصقة 2',
      'البدائل العينية 2',
      'الورشة 2',
      'أخلاقيات المهنة',
      'مشروع التخرج'
    ]
  ]
]

const activities = [
  { name: 'المحاضرات النظرية', icon: '📖' },
  { name: 'المحاكاة العملية', icon: '🧊' },
  { name: 'الفيديوهات التعليمية', icon: '🎬' },
]

function subscribeToRoute(onChange) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function readRoute() {
  return window.location.hash
}

function routeLink(route) {
  return '#/' + route.map(encodeURIComponent).join('/')
}

function navigate(route) {
  window.location.hash = routeLink(route)
}

function parseRoute(hash) {
  if (!hash.startsWith('#/')) return []

  let segments
  try {
    segments = hash.slice(2).split('/').map(decodeURIComponent)
  } catch {
    return []
  }

  const [departmentId, stageId, semesterId, subject, activity] = segments
  const department = departments.findIndex((_, index) => String(index) === departmentId)
  if (department === -1) return []
  const stage = stages.findIndex((_, index) => String(index) === stageId)
  if (stage === -1) return [department]
  if (semesterId !== '0' && semesterId !== '1') return [department, stage]

  const semester = Number(semesterId)
  const route = [department, stage, semester]
  if (department !== 0 || !curriculum[stage][semester].includes(subject)) return route
  route.push(subject)
  if (activities.some(item => item.name === activity)) route.push(activity)
  return route
}

const semesters = ['الفصل الأول', 'الفصل الثاني']

const opticsCourses = curriculum.flatMap((stage, stageIndex) =>
  stage.flatMap((semester, semesterIndex) =>
    semester.map(subject => ({subject, stageIndex, semesterIndex})),
  ),
)

function normalizeCourseName(value) {
  return value
    .normalize('NFKD')
    .replace(/\p{M}|ـ/gu, '')
    .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

function CourseSearch({card, grid}) {
  const [query, setQuery] = useState('')
  const search = normalizeCourseName(query)
  const terms = search.split(' ')
  const results = search ? opticsCourses.filter(({subject}) => {
    const title = normalizeCourseName(subject)
    return terms.every(term => title.includes(term))
  }) : []

  return (
    <div role="search" aria-label="البحث في مقررات تقنيات البصريات" style={{marginBottom: '24px'}}>
      <label htmlFor="course-search" style={{display: 'block', marginBottom: '8px'}}>ابحث عن مقرر</label>
      <input
        id="course-search"
        type="search"
        value={query}
        onChange={event => setQuery(event.target.value)}
        style={{...card, padding: '12px', cursor: 'text', maxWidth: '480px'}}
      />
      <p role="status">{search && (results.length ? 'عدد النتائج: ' + results.length : 'لا توجد مقررات مطابقة.')}</p>
      {results.length > 0 && (
        <div style={grid}>
          {results.map(({subject, stageIndex, semesterIndex}) => (
            <button
              key={JSON.stringify([stageIndex, semesterIndex, subject])}
              style={card}
              onClick={() => navigate([0, stageIndex, semesterIndex, subject])}
            >
              <OrbitIcon path={sectionIcons.subject} size={28} />
                <strong>{subject}</strong>
              <div>{stages[stageIndex]} · {semesters[semesterIndex]}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

const trialLensImages = [
  ['01_Trial_Lens_Case.png', 'حقيبة العدسات التجريبية'],
  ['02_Trial_Frame.png', 'الإطار التجريبي'],
  ['03_Spherical_Lenses.png', 'العدسات الكروية'],
  ['04_Cylindrical_Lens.png', 'العدسة الأسطوانية'],
  ['05_Prism_Lens.png', 'العدسة المنشورية'],
  ['06_Jackson_Cross_Cylinder_JCC.png', 'أسطوانة جاكسون المتصالبة (JCC)'],
  ['07_Maddox_Rod.png', 'قضيب مادوكس'],
  ['08_Occluders.png', 'أدوات حجب الرؤية'],
  ['09_Subjective_Refraction_Workflow.png', 'خطوات قياس الانكسار الذاتي'],
]

function LearningFrame({title, file}) {
  return (
    <iframe
      title={title}
      src={`${import.meta.env.BASE_URL}${file}`}
      sandbox="allow-scripts"
      loading="lazy"
      style={{width: '100%', height: '78vh', border: 0, borderRadius: '12px'}}
    />
  )
}

const sectionIcons = {
  stage: 'M2 12l14-7 14 7-14 7Z M7 15v7c5 5 13 5 18 0v-7 M29 13v9',
  semester: 'M5 7h22v21H5z M5 13h22 M10 4v6 M22 4v6 M10 18h3 M19 18h3 M10 23h3',
  subject: 'M16 9c-4-4-9-4-13-3v19c4-1 9-1 13 3 4-4 9-4 13-3V6c-4-1-9-1-13 3Z M16 9v19',
  home: 'M4 15 16 4l12 11 M7 13v15h7v-8h4v8h7V13',
}
const orbitPanel = {
  background: 'linear-gradient(150deg, #0c2d42, #041527 72%)',
  border: '1px solid #20dce9',
  boxShadow: 'inset 0 0 12px #2be7f326',
  borderRadius: '16px',
  color: '#f8fafc',
}

function OrbitIcon({ path, size = 44 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" fill="none"
      stroke="#44eff4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      style={{display: 'block', marginInline: 'auto', flexShrink: 0}}>
      <path d={path} />
    </svg>
  )
}

const activityIcons = {
  'المحاضرات النظرية': 'M4 5h24 M6 5v15h20V5 M11 10h10 M11 14h8 M16 20v7 M10 27l6-5 6 5',
  'المحاكاة العملية': 'M12 4h8 M14 4v9L7 24a2 2 0 0 0 2 4h14a2 2 0 0 0 2-4l-7-11V4 M11 20h10 M15 24h.01 M19 23h.01',
  'الفيديوهات التعليمية': 'M7 6h18a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4Z M13 11l8 5-8 5Z',
  gallery: 'M5 10h20v16H5z M9 7l17-3 3 16 M6 23l6-6 5 5 3-3 4 4 M20 14h.01',
}

function CourseActivityCards({ items, onOpen, panel = orbitPanel }) {
  return (
    <div dir="rtl" style={{display: 'grid', gap: '12px',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 145px), 1fr))'}}>
      {items.map(({name, label = name, icon = name, available, disabled = false}) => (
        <button key={icon} type="button" disabled={disabled} onClick={() => onOpen(name)}
          style={{display: 'grid', justifyItems: 'center', alignContent: 'center', gap: '9px',
            minHeight: '124px', padding: '12px 8px', borderRadius: '16px',
            ...panel, cursor: disabled ? 'default' : 'pointer', font: 'inherit'}}>
          <OrbitIcon path={activityIcons[icon]} />
          <strong>{label}</strong>
          <small style={{color: available ? 'var(--accent-teal, #8ff0cd)' : 'var(--text-secondary, #cbd5e1)'}}>
            {available ? 'محتوى متاح' : 'سيضاف لاحقاً'}
          </small>
        </button>
      ))}
    </div>
  )
}

function TrialLensCard() {
  return (
    <div style={{position: 'relative', overflow: 'hidden', aspectRatio: '1536 / 562',
      marginBottom: '12px', background: '#041327', borderRadius: '16px'}}>
      <img src={import.meta.env.BASE_URL + 'trial-lens-card.png'}
        alt="مجموعة العدسات التجريبية. تُستخدم لاختيار قوة العدسة أثناء فحص النظر."
        width="1536" height="1024"
        style={{position: 'absolute', top: '-22.78%', left: 0, display: 'block', width: '100%', height: 'auto'}} />
    </div>
  )
}

function renderCourseActivity(subject, activity, grid) {
  return activity === 'الفيديوهات التعليمية' && subject === 'النظارات الطبية 1' ? (
    <>
      <h3>صور مجموعة العدسات التجريبية</h3>
      <div style={grid}>
        {trialLensImages.map(([file, title]) => (
          <figure key={file} style={{margin: 0}}>
            <a
              href={import.meta.env.BASE_URL + 'trial-lens-images/' + file}
              target="_blank"
              rel="noopener"
              aria-label={'فتح صورة ' + title + ' بالحجم الكامل'}
            >
              <img
                src={import.meta.env.BASE_URL + 'trial-lens-images/' + file}
                alt={title}
                loading="lazy"
                style={{display: 'block', width: '100%', borderRadius: '12px'}}
              />
            </a>
            <figcaption style={{marginTop: '8px'}}>{title}</figcaption>
          </figure>
        ))}
      </div>
    </>
  ) : activity === 'الفيديوهات التعليمية' && subject === 'الأجهزة البصرية 2' ? (
    <figure style={{margin: 0}}>
      <figcaption style={{marginBottom: '12px'}}>نظارات باغوليني المخطّطة (فيديو صامت)</figcaption>
      <video
        aria-label="الفيديو التعليمي لنظارات باغوليني المخطّطة"
        controls
        playsInline
        preload="metadata"
        style={{width: '100%', maxWidth: '720px', borderRadius: '12px'}}
      >
        <source src={import.meta.env.BASE_URL + 'bagolini_silent_educational.mp4'} type="video/mp4" />
      </video>
    </figure>
  ) : activity === 'المحاضرات النظرية' && subject === 'النظارات الطبية 1' ? (
    <a
      href={import.meta.env.BASE_URL + 'Trial_Lens_Set_Illustrated_Anonymous.pdf'}
      target="_blank"
      rel="noopener"
      style={{color: '#67e8f9'}}
    >
      مجموعة العدسات التجريبية المصوّرة (PDF)
    </a>
  ) : activity === 'المحاضرات النظرية' && subject === 'الصحة العينية 2' ? (
    <ol style={{textAlign: 'start', maxWidth: '32rem', marginInline: 'auto'}}>
      {[
        ['فقدان البصر التدريجي (PDF)', 'Gradual_Visual_Loss.pdf'],
        ['الفرز السريري لفقدان البصر الحاد (PDF)', 'Acute_Vision_Loss_Triage_HUD.pdf'],
        ['الصحة العينية — العملي 2 (PowerPoint)', 'pract 2 ey health (1).pptx'],
      ].map(([title, file]) => (
        <li key={file} style={{marginBlock: '10px'}}>
          <a href={import.meta.env.BASE_URL + file} target="_blank" rel="noopener">{title}</a>
        </li>
      ))}
    </ol>
  ) : activity === 'المحاكاة العملية' && subject === 'الصحة العينية 2' ? (
    <>
      {[
        ['محاكاة فقدان البصر التدريجي', 'gradual_visual_loss_simulation.html'],
        ['محاكاة الفرز السريري لفقدان البصر الحاد', 'acute_vision_loss_triage_hud.html'],
        ['الأطلس التفاعلي لفقدان البصر الحاد', 'acute_vision_loss_atlas_pro.html'],
      ].map(([title, file], index) => (
        <details key={file} name="ocular-health-simulations" open={index === 0}>
          <summary style={{cursor: 'pointer', padding: '12px'}}>{title}</summary>
          <LearningFrame title={title} file={file} />
        </details>
      ))}
    </>
  ) : activity === 'المحاكاة العملية' && subject === 'تشريح الرأس والرقبة' ? (
    <LearningFrame title="مختبر تشريح الرأس" file="head-anatomy-lab.html" />
  ) : activity === 'المحاكاة العملية' && subject === 'تشريح العين' ? (
    <>
      <details name="eye-anatomy-simulations" open>
        <summary style={{cursor: 'pointer', padding: '12px'}}>استوديو تشريح العين ثلاثي الأبعاد</summary>
        <LearningFrame title="استوديو تشريح العين ثلاثي الأبعاد" file="eye_anatomy_3d_studio.html" />
      </details>
      <details name="eye-anatomy-simulations">
        <summary style={{cursor: 'pointer', padding: '12px'}}>مختبر تشريح العين</summary>
        <LearningFrame title="مختبر تشريح العين" file="eye-lab.html" />
      </details>
      <details name="eye-anatomy-simulations">
        <summary style={{cursor: 'pointer', padding: '12px'}}>مختبر تشريح العين — النسخة الجديدة</summary>
        <LearningFrame title="مختبر تشريح العين — النسخة الجديدة" file="eye-anatomy-lab-v2.html" />
      </details>
    </>
  ) : activity === 'المحاكاة العملية' && subject === 'البدائل العينية 1' ? (
    <LearningFrame title="مختبر باغوليني البصري 3D" file="Bagolini_Stage4_Optical_3D_Lab.html" />
  ) : activity === 'المحاكاة العملية' && /^الأجهزة البصرية(?:\s+\d+)?$/.test(subject) ? (
    ['الأجهزة البصرية 2', 'الأجهزة البصرية 3', 'الأجهزة البصرية 4'].includes(subject) ? (
      <>
        {[
          ['محاكاة المصباح الشقي', 'slit-lamp-simulation.html'],
          ...(subject === 'الأجهزة البصرية 2'
            ? [
          ['محاكاة باغوليني التفاعلية', 'Bagolini_Interactive_Lecture.html'],
          ['محاكاة السينوبتوفور التفاعلية', 'Synoptophore_Interactive_AR.html'],
          ['محاكاة السينوبتوفور — النسخة الثانية (3D)', 'synoptophore3d.html'],
        ]
            : [
                ['محاكاة جهاز السينوبتوفور', 'synoptophore-simulation.html'],
                subject === 'الأجهزة البصرية 3'
                  ? ['محاكاة مقياس ضغط العين', 'tonometer-simulation (1).html']
                  : ['محاكاة نظارات باغوليني', 'bagolini-simulation.html'],
              ]),
          ...(subject === 'الأجهزة البصرية 4'
            ? [['محاكاة نظارات باغوليني 3D', 'Bagolini_Stage3_3D_Interactive.html']]
            : []),
        ].map(([title, file], index) => (
          <details key={file} name="optical-instruments-simulations" open={index === 0}>
            <summary style={{cursor: 'pointer', padding: '12px'}}>{title}</summary>
            <LearningFrame title={title} file={file} />
          </details>
        ))}
      </>
    ) : (
      <LearningFrame title="محاكاة المصباح الشقي" file="slit-lamp-simulation.html" />
    )
  ) : null
}

export default function App() {
  const hash = useSyncExternalStore(subscribeToRoute, readRoute)
  const route = parseRoute(hash)
  const [department = null, stage = null, semester = null, subject = null, activity = null] = route
  const routeLabels = [departments[department]?.name, stages[stage], semesters[semester], subject, activity]

  const isOptics = department === 0
  const panel = isOptics ? {
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-color)',
    borderRadius: '20px',
    boxShadow: 'var(--card-shadow)',
  } : orbitPanel

  const card = {
    ...panel,
    padding: '25px 15px',
    cursor: 'pointer',
    width: '100%',
    fontFamily: 'inherit',
    boxSizing: 'border-box'
  }

  const grid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
    gap: '16px'
  }

  function goBack() {
    navigate(route.slice(0, -1))
  }

  function goHome() {
    navigate([])
  }

  const homeHref = routeLink([])
  if (department === null) {
    return (
      <>
        <DesktopNotice />
        <OrbitV2Shell homeHref={homeHref}>
          <OrbitV2Home departments={departments} onOpen={index => navigate([index])} />
        </OrbitV2Shell>
      </>
    )
  }

  const courseContent = (
      <section className={isOptics ? 'v2-course-content' : undefined} style={{
        maxWidth: isOptics ? '1120px' : '950px',
        margin: 'auto',
        padding: '25px 20px'
      }}>

        {department !== null && (
          <button style={{
            ...card, width: 'auto', padding: '10px 25px'
          }} onClick={goBack}>
            العودة →
          </button>
        )}

        {route.length > 0 && (
          <nav aria-label="المسار الدراسي" style={{margin: '16px 0 24px'}}>
            <ol style={{
              display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
              alignItems: 'baseline', gap: '8px', listStyle: 'none', margin: 0, padding: 0,
            }}>
              {routeLabels.slice(0, route.length).map((label, index) => (
                <li key={index} style={{display: 'inline-flex', alignItems: 'baseline', gap: '8px', maxWidth: '100%'}}>
                  {index > 0 && <span aria-hidden="true" style={{color: '#94a3b8'}}>‹</span>}
                  {index === route.length - 1 ? (
                    <span aria-current="page" style={{fontWeight: 'bold'}}>{label}</span>
                  ) : (
                    <a href={routeLink(route.slice(0, index + 1))} style={{color: '#67e8f9', padding: '4px 2px'}}>
                      {label}
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {department !== null && stage === null && (
          <>
            {department === 0 && <CourseSearch card={card} grid={grid} />}
            <h2>اختر المرحلة الدراسية</h2>
            <div style={grid}>
              {stages.map((s, i) => (
                <button key={i} style={card}
                  onClick={() => navigate([...route, i])}>
                  <OrbitIcon path={sectionIcons.stage} />
                  <h2>{s}</h2>
                  <p>الفصل الأول والثاني</p>
                </button>
              ))}
            </div>
          </>
        )}

        {stage !== null && semester === null && (
          <>
            <h2>اختر الفصل الدراسي</h2>
            <div style={grid}>
              {semesters.map((s, i) => (
                <button key={i} style={card}
                  onClick={() => navigate([...route, i])}>
                  <OrbitIcon path={sectionIcons.semester} />
                  <h2>{s}</h2>
                  <p>{department === 0
                    ? curriculum[stage][i].length + ' مواد دراسية'
                    : 'سيضاف المنهاج لاحقاً'}</p>
                </button>
              ))}
            </div>
          </>
        )}

        {semester !== null && subject === null && (
          <>
            <h2>المواد الدراسية</h2>
            {department === 0 ? (
              <div style={grid}>
                {curriculum[stage][semester].map((s, i) => (
                  <button key={i} style={card}
                    onClick={() => navigate([...route, s])}>
                    <OrbitIcon path={sectionIcons.subject} />
                    <h3>{s}</h3>
                    <p style={{color: isOptics ? 'var(--text-secondary)' : '#38bdf8'}}>فتح المادة</p>
                  </button>
                ))}
              </div>
            ) : (
              <p>سيتم إضافة منهاج هذا القسم لاحقاً.</p>
            )}
          </>
        )}

        {subject !== null && activity === null && (
          <>
            <h2>{subject}</h2>
            {subject === 'النظارات الطبية 1' && <TrialLensCard />}
            <CourseActivityCards
              items={[
                ...(subject === 'النظارات الطبية 1' ? [{
                  name: 'الفيديوهات التعليمية', label: 'صور المجموعة', icon: 'gallery', available: true,
                }] : []),
                ...activities.map(({name}) => ({
                  name,
                  label: subject === 'النظارات الطبية 1' && name === 'المحاضرات النظرية' ? 'المحاضرة' : name,
                  disabled: subject === 'النظارات الطبية 1' && name === 'الفيديوهات التعليمية',
                  available: !(subject === 'النظارات الطبية 1' && name === 'الفيديوهات التعليمية')
                    && renderCourseActivity(subject, name, grid) !== null,
                })),
              ]}
              panel={panel}
              onOpen={name => navigate([...route, name])}
            />
          </>
        )}

        {activity !== null && (
          <div style={{...card, cursor: 'default'}}>
            <h2>{activity}</h2>
              {renderCourseActivity(subject, activity, grid) ?? (
                <p>سيضاف المحتوى التعليمي الخاص بهذه المادة لاحقاً.</p>
              )}
          </div>
        )}

      </section>
  )

  if (isOptics) {
    return (
      <>
        <DesktopNotice />
        <OrbitV2Shell homeHref={homeHref}>
          <main style={{textAlign: 'center'}}>{courseContent}</main>
        </OrbitV2Shell>
      </>
    )
  }

  return (
    <>
      <DesktopNotice />
      <main className="orbit-desktop-content" dir="rtl" style={{
        position: 'fixed', inset: 0, overflow: 'auto',
        background: 'radial-gradient(ellipse at top, #0c2d42, #061426 46%, #041122)',
        color: 'white', fontFamily: 'Arial, sans-serif', textAlign: 'center'
      }}>
      <header style={{
        padding: '25px',
        borderBottom: '1px solid #237a8c'
      }}>
        <h1 style={{color: '#67e8f9', fontSize: '32px'}}>
          OPTICS ORBIT
        </h1>
        <p>منصة المحاكاة الطبية والتعليم الجامعي</p>
        <button style={{
          ...card, width: 'auto', padding: '10px 20px', display: 'inline-flex', alignItems: 'center', gap: '8px'
        }} onClick={goHome}>
          <OrbitIcon path={sectionIcons.home} size={19} /> الرئيسية
        </button>
      </header>
        {courseContent}
      <footer style={{padding: '30px', color: '#94a3b8'}}>
        OPTICS ORBIT © 2026
      </footer>
      </main>
    </>
  )
}
