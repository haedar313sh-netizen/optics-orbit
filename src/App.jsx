import { useState, useSyncExternalStore } from 'react'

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

function TrialLensCard({ onOpen }) {
  const [coverFile, coverTitle] = trialLensImages[0]
  const linkStyle = {
    flex: '1 1 150px', padding: '12px', borderRadius: '12px',
    border: '1px solid #23889c', background: '#102638', color: '#f0fdfa',
    font: 'inherit', textAlign: 'center',
  }

  return (
    <section dir="rtl" aria-labelledby="trial-lens-title" style={{marginBottom: '24px'}}>
      <div style={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px', padding: '16px',
        background: '#081b2c', border: '1px solid #23889c', borderRadius: '16px'}}>
        <div style={{flex: '1 1 240px'}}>
          <h3 id="trial-lens-title" style={{margin: 0}}>مجموعة العدسات التجريبية</h3>
          <p style={{margin: '8px 0 0'}}>تُستخدم لاختيار قوة العدسة أثناء فحص النظر.</p>
        </div>
        <div style={{flex: '1 1 240px', minWidth: 0}}>
          <img src={import.meta.env.BASE_URL + 'trial-lens-images/' + coverFile} alt={coverTitle}
            style={{display: 'block', width: '100%', maxHeight: '240px', objectFit: 'contain', borderRadius: '12px'}} />
        </div>
      </div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px'}}>
        <button type="button" style={{...linkStyle, cursor: 'pointer'}}
          onClick={() => onOpen('الفيديوهات التعليمية')}>صور المجموعة</button>
        <button type="button" style={{...linkStyle, cursor: 'pointer'}}
          onClick={() => onOpen('المحاضرات النظرية')}>المحاضرة</button>
        <span style={{...linkStyle, color: '#cbd5e1'}}>
          فيديوهات تعليمية <small style={{display: 'block'}}>سيضاف لاحقاً</small>
        </span>
      </div>
    </section>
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
  ) : activity === 'المحاكاة العملية' && subject === 'البدائل العينية 1' ? (
    <LearningFrame title="مختبر باغوليني البصري 3D" file="Bagolini_Stage4_Optical_3D_Lab.html" />
  ) : activity === 'المحاكاة العملية' && /^الأجهزة البصرية(?:\s+\d+)?$/.test(subject) ? (
    ['الأجهزة البصرية 2', 'الأجهزة البصرية 3', 'الأجهزة البصرية 4'].includes(subject) ? (
      <>
        {[
          ['محاكاة المصباح الشقي', 'slit-lamp-simulation.html'],
          ...(subject === 'الأجهزة البصرية 2'
            ? [['محاكاة باغوليني التفاعلية', 'Bagolini_Interactive_Lecture.html']]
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

  const card = {
    background: '#152a40',
    border: '1px solid #29445e',
    borderRadius: '18px',
    padding: '25px 15px',
    color: 'white',
    cursor: 'pointer',
    width: '100%',
    fontFamily: 'inherit',
    boxSizing: 'border-box'
  }

  const grid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
    gap: '20px'
  }

  function goBack() {
    navigate(route.slice(0, -1))
  }

  function goHome() {
    navigate([])
  }

  return (
    <main dir="rtl" style={{
      position: 'fixed',
      inset: 0,
      overflow: 'auto',
      background: '#0b192b',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center'
    }}>

      <header style={{
        padding: '25px',
        borderBottom: '1px solid #29445e'
      }}>
        <h1 style={{color: '#67e8f9', fontSize: '32px'}}>
          OPTICS ORBIT
        </h1>
        <p>منصة المحاكاة الطبية والتعليم الجامعي</p>
        <button style={{
          ...card, width: 'auto', padding: '10px 20px'
        }} onClick={goHome}>
          🏠 الرئيسية
        </button>
      </header>

      <section style={{
        maxWidth: '950px',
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

        {department === null && (
          <>
            <h2>اختر القسم الدراسي</h2>
            <div style={grid}>
              {departments.map((d, i) => (
                <button key={i} style={{
                  ...card, borderTop: `4px solid ${d.color}`
                }} onClick={() => navigate([...route, i])}>
                  <div style={{fontSize: '50px'}}>{d.icon}</div>
                  <h2>{d.name}</h2>
                  <p style={{color: d.color}}>{d.en}</p>
                  <p>4 مراحل دراسية</p>
                </button>
              ))}
            </div>
          </>
        )}

        {department !== null && stage === null && (
          <>
            {department === 0 && <CourseSearch card={card} grid={grid} />}
            <h2>اختر المرحلة الدراسية</h2>
            <div style={grid}>
              {stages.map((s, i) => (
                <button key={i} style={card}
                  onClick={() => navigate([...route, i])}>
                  <div style={{fontSize: '45px'}}>🎓</div>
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
                  <div style={{fontSize: '45px'}}>📚</div>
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
                    <div style={{fontSize: '35px'}}>📘</div>
                    <h3>{s}</h3>
                    <p style={{color: '#38bdf8'}}>فتح المادة</p>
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
            {subject === 'النظارات الطبية 1' && (
              <TrialLensCard onOpen={name => navigate([...route, name])} />
            )}
            <div style={grid}>
              {activities.map(a => {
                const available = renderCourseActivity(subject, a.name, grid) !== null
                return (
                  <button key={a.name} style={card}
                    onClick={() => navigate([...route, a.name])}>
                    <div style={{fontSize: '45px'}} aria-hidden="true">{a.icon}</div>
                    <h3>{a.name}</h3>
                    <span style={{color: available ? '#6ee7b7' : '#cbd5e1'}}>
                      {available ? 'محتوى متاح' : 'سيضاف لاحقاً'}
                    </span>
                  </button>
                )
              })}
            </div>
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

      <footer style={{padding: '30px', color: '#94a3b8'}}>
        OPTICS ORBIT © 2026
      </footer>

    </main>
  )
}
