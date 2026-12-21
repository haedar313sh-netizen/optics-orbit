import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { DesktopNotice } from './OrbitLanding.jsx'
import { OrbitV2Shell } from './OrbitV2.jsx'

const englishLabels = new Map([
  ["تشريح الرأس والرقبة","Head and Neck Anatomy"],
  ["مبادئ الكيمياء","Principles of Chemistry"],
  ["مختبر ELISA الافتراضي ثلاثي الأبعاد","Interactive 3D ELISA Laboratory"],
  ["مختبر ELISA التفاعلي — الإصدار الرابع (V4)","ELISA Interactive Laboratory — Version 4"],
  ["محاكاة جهاز cobas e 411 ثلاثية الأبعاد","cobas e 411 3D Simulation"],
  ["محاكاة جهاز cobas integra 400 plus ثلاثية الأبعاد","cobas integra 400 plus 3D Simulation"],
  ["الفيزياء الطبية والبصرية","Medical and Optical Physics"],
  ["الأحياء","Biology"],
  ["أطلس الدماغ ثلاثي الأبعاد","3D Brain Atlas"],
  ["أطلس تشريح العين ووظائفها","Functional Eye Anatomy Atlas"],
  ["أطلس جسم الإنسان ثلاثي الأبعاد (Astra AI)","3D Human Body Atlas (Astra AI)"],
  ["أطلس جسم الإنسان ثلاثي الأبعاد","3D Human Body Atlas"],
  ["محاكاة التشريح وجهاز التحليل المخبري","Anatomy and Laboratory Analyzer Simulation"],
  ["مبادئ الحاسوب","Computer Fundamentals"],
  ["حقوق الإنسان والديمقراطية","Human Rights and Democracy"],
  ["اللغة الإنجليزية","English Language"],
  ["تشريح العين","Eye Anatomy"],
  ["فيديو تشريح العين 1","Eye Anatomy Video 1"],
  ["فيديو تشريح العين 2","Eye Anatomy Video 2"],
  ["الكيمياء الحياتية","Biochemistry"],
  ["اللغة العربية","Arabic Language"],
  ["فسلجة العين والرؤيا","Physiology of the Eye and Vision"],
  ["الأجهزة البصرية","Optical Instruments"],
  ["الصحة العينية","Ocular Health"],
  ["أخطاء الانكسار","Refractive Errors"],
  ["محاكاة منظار الشبكية","Ophthalmoscope Simulation"],
  ["التطبيقات الإحصائية","Applied Statistics"],
  ["المصطلحات الطبية","Medical Terminology"],
  ["جرائم نظام البعث في العراق","Crimes of the Baath Regime in Iraq"],
  ["أدوية","Pharmacology"],
  ["الليزر في طب العيون","Lasers in Ophthalmology"],
  ["مشاكل العين في الاضطرابات الجهازية","Ocular Manifestations of Systemic Disorders"],
  ["النظارات الطبية","Prescriptive Eyewear"],
  ["الحول","Strabismus"],
  ["الحول الإنسي (PDF)","Esotropia (PDF)"],
  ["الأطلس التفاعلي للحول الإنسي","Interactive Esotropia Atlas"],
  ["محاكاة الحول الداخلي","Esotropia Simulation"],
  ["مختبر الحول الإنسي 3D / 4D","Esotropia Lab Pro 3D / 4D"],
  ["مختبر الحول الإنسي المصوّر 3D / 4D","Esotropia Visual Lab 3D / 4D"],
  ["علاج أمراض العين بالليزر","Laser Treatment of Eye Diseases"],
  ["تطبيقات الحاسبة","Computer Applications"],
  ["طرق بحث","Research Methods"],
  ["أمراض العين","Eye Diseases"],
  ["الورشة","Workshop"],
  ["النظارات والعدسات اللاصقة","Eyeglasses and Contact Lenses"],
  ["البدائل العينية","Ocular Prosthetics"],
  ["أشعة وسونار العين","Ocular Radiology and Ultrasound"],
  ["طب عيون الأطفال","Pediatric Ophthalmology"],
  ["أخلاقيات المهنة","Professional Ethics"],
  ["مشروع التخرج","Graduation Project"],
  ["المرحلة الأولى","Stage 1"],
  ["المرحلة الثانية","Stage 2"],
  ["المرحلة الثالثة","Stage 3"],
  ["المرحلة الرابعة","Stage 4"],
  ["الفصل الأول","Semester 1"],
  ["الفصل الثاني","Semester 2"],
  ["المحاضرات النظرية","Lectures"],
  ["المحاكاة العملية","Practical Simulations"],
  ["الفيديوهات التعليمية","Educational Videos"],
  ["صور المجموعة","Set Photos"],
  ["المحاضرة","Lecture"],
  ["محتوى متاح","Content available"],
  ["سيضاف لاحقاً","Coming soon"],
  ["اختر المرحلة الدراسية","Choose a stage"],
  ["اختر الفصل الدراسي","Choose a semester"],
  ["الفصل الأول والثاني","Semesters 1 and 2"],
  ["سيضاف المنهاج لاحقاً","Curriculum coming soon"],
  ["المواد الدراسية","Courses"],
  ["فتح المادة","Open course"],
  ["سيتم إضافة منهاج هذا القسم لاحقاً.","The curriculum for this department will be added later."],
  ["سيضاف المحتوى التعليمي الخاص بهذه المادة لاحقاً.","Learning materials for this course will be added later."],
  ["المسار الدراسي","Academic path"],
  ["البحث في مقررات تقنيات البصريات","Search Optics Techniques courses"],
  ["ابحث عن مقرر","Search for a course"],
  ["عدد النتائج: ","Results: "],
  ["لا توجد مقررات مطابقة.","No matching courses."],
  [" مواد دراسية"," courses"],
  ["العودة →","← Back"],
  ["حقيبة العدسات التجريبية","Trial Lens Case"],
  ["الإطار التجريبي","Trial Frame"],
  ["العدسات الكروية","Spherical Lenses"],
  ["العدسة الأسطوانية","Cylindrical Lens"],
  ["العدسة المنشورية","Prism Lens"],
  ["أسطوانة جاكسون المتصالبة (JCC)","Jackson Cross Cylinder (JCC)"],
  ["قضيب مادوكس","Maddox Rod"],
  ["أدوات حجب الرؤية","Occluders"],
  ["خطوات قياس الانكسار الذاتي","Subjective Refraction Workflow"],
  ["صور مجموعة العدسات التجريبية","Trial Lens Set Photos"],
  ["مجموعة العدسات التجريبية. تُستخدم لاختيار قوة العدسة أثناء فحص النظر.","Trial lens set used to select lens power during an eye examination."],
  ["نظارات باغوليني المخطّطة (فيديو صامت)","Bagolini Striated Glasses (silent video)"],
  ["الفيديو التعليمي لنظارات باغوليني المخطّطة","Bagolini Striated Glasses educational video"],
  ["مجموعة العدسات التجريبية المصوّرة (PDF)","Illustrated Trial Lens Set (PDF)"],
  ["فقدان البصر التدريجي (PDF)","Gradual Visual Loss (PDF)"],
  ["الفرز السريري لفقدان البصر الحاد (PDF)","Acute Vision Loss Triage (PDF)"],
  ["الصحة العينية — العملي 2 (PowerPoint)","Ocular Health — Practical 2 (PowerPoint)"],
  ["محاكاة فقدان البصر التدريجي","Gradual Visual Loss Simulation"],
  ["محاكاة الفرز السريري لفقدان البصر الحاد","Acute Vision Loss Triage Simulation"],
  ["الأطلس التفاعلي لفقدان البصر الحاد","Interactive Acute Vision Loss Atlas"],
  ["مختبر تشريح الرأس","Head Anatomy Lab"],
  ["استوديو تشريح العين ثلاثي الأبعاد","3D Eye Anatomy Studio"],
  ["مختبر تشريح العين","Eye Anatomy Lab"],
  ["مختبر تشريح العين — النسخة الجديدة","Eye Anatomy Lab — New Edition"],
  ["مختبر باغوليني البصري 3D","3D Bagolini Optical Lab"],
  ["محاكاة المصباح الشقي","Slit Lamp Simulation"],
  ["محاكاة باغوليني التفاعلية","Interactive Bagolini Simulation"],
  ["محاكاة السينوبتوفور التفاعلية","Interactive Synoptophore Simulation"],
  ["محاكاة السينوبتوفور — النسخة الثانية (3D)","Synoptophore Simulation — Second Edition (3D)"],
  ["محاكاة جهاز السينوبتوفور","Synoptophore Simulation"],
  ["محاكاة مقياس ضغط العين","Tonometer Simulation"],
  ["محاكاة نظارات باغوليني","Bagolini Glasses Simulation"],
  ["محاكاة نظارات باغوليني 3D","3D Bagolini Glasses Simulation"],
])

function englishLabel(label) {
  const numbered = typeof label === 'string' && label.match(/^(.*) (\d+)$/)
  return englishLabels.get(label) ?? (numbered && englishLabels.has(numbered[1])
    ? englishLabels.get(numbered[1]) + ' ' + numbered[2]
    : label)
}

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
      'تشريح العين',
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

function CourseSearch({card, grid, t}) {
  const [query, setQuery] = useState('')
  const search = normalizeCourseName(query)
  const terms = search.split(' ')
  const results = search ? opticsCourses.filter(({subject}) => {
    const titles = [subject, englishLabel(subject)].map(normalizeCourseName)
    return titles.some(title => terms.every(term => title.includes(term)))
  }) : []

  return (
    <div role="search" aria-label={t('البحث في مقررات تقنيات البصريات')} style={{marginBottom: '24px'}}>
      <label htmlFor="course-search" style={{display: 'block', marginBottom: '8px'}}>{t('ابحث عن مقرر')}</label>
      <input
        id="course-search"
        type="search"
        value={query}
        onChange={event => setQuery(event.target.value)}
        style={{...card, padding: '12px', cursor: 'text', maxWidth: '480px'}}
      />
      <p role="status">{search && (results.length ? t('عدد النتائج: ') + results.length : t('لا توجد مقررات مطابقة.'))}</p>
      {results.length > 0 && (
        <div style={grid}>
          {results.map(({subject, stageIndex, semesterIndex}) => (
            <button
              key={JSON.stringify([stageIndex, semesterIndex, subject])}
              style={card}
              onClick={() => navigate([0, stageIndex, semesterIndex, subject])}
            >
              <OrbitIcon path={sectionIcons.subject} size={28} />
                <strong>{t(subject)}</strong>
              <div>{t(stages[stageIndex])} · {t(semesters[semesterIndex])}</div>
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

// Keep each live model in its original DOM so the simulator retains its controls.
const pin = (target, extra = '') => `${target}{position:sticky;top:0;z-index:4;align-self:start;${extra}}`
const height = 'height:clamp(160px,37vh,340px);height:clamp(160px,37dvh,340px);'
const visual = (target, background = '#081827') => pin(target, `max-height:42vh;max-height:42dvh;overflow:hidden;background:${background};border-radius:12px;`)
const visualPair = visual('main > .views') + 'main > .views{grid-template-columns:repeat(2,minmax(0,1fr))}main > .views .screen svg{max-height:32vh;max-height:32dvh}'
const eyeLab = 'body,body.m{height:100%;overflow:hidden}body main,body.m main{display:flex;flex-direction:column;min-height:0;overflow:hidden}body #view,body.m #view{flex:0 0 48%;min-height:0;width:100%;overflow:hidden}body #side,body.m #side{flex:1;width:auto;min-height:0;overflow:auto;border-inline-start:0}'
const strabismusLab = '.layout{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(125px,1fr);height:max(390px,96dvh);align-items:stretch}.layout > section.card{overflow:visible}.layout > aside{min-height:0;overflow:auto;overscroll-behavior:contain}' + '#viewport{' + height + '}.layout > section.card .stagehead,.layout > section.card .head,.layout > section.card .stagefoot{padding-block:6px}'
const bagolini3d = 'main > .grid{grid-template-columns:minmax(0,1fr);align-items:start}' + pin('main > .grid > section:first-child') + '#c{' + height + '}'
const rulesByFile = {
  'elisa_3d_laboratory_system.html': pin('#viewport-box:not(.expanded)') + '#viewport-box:not(.expanded){height:clamp(180px,46dvh,390px)}',
  'cobas-e411-simulator.html': '#main{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:minmax(0,1fr) minmax(0,1fr)}#viewport{grid-column:1/-1;grid-row:1;min-height:0}#main > .side{grid-row:2;width:auto;min-width:0;min-height:0;display:flex!important;overflow:auto}',
  'roche_cobas_integra_400_plus_interactive_3d_medical_laboratory_simulator.html': 'main{grid-template-columns:minmax(0,1fr)!important}main > section,main > aside{grid-column:1!important}main > section:has(> #viewport-container){display:contents}'+pin('#viewport-container','grid-row:1;'+height),
  'Esotropia_Lab_Pro_3D_4D.html': strabismusLab,
  'Esotropia_Visual_Lab_Embedded_Diagrams.html': strabismusLab,
  'esotropias_interactive_atlas.html': pin('#motility .sim-stage','max-height:52dvh;overflow:auto;')+'#motility .grid-2{grid-template-columns:minmax(0,1fr)}',
  'esotropia-sim.html': visual('section.on > canvas:first-of-type','#f4f8fb')+'section.on > canvas:first-of-type{display:block;object-fit:contain;width:100%}',
  'gradual_visual_loss_simulation.html': '.grid-main{grid-template-columns:minmax(0,1fr)}.grid-main > .panel:has(.vision-viewport){order:-1}'+pin('.grid-main > .panel:has(.vision-viewport)')+'.vision-viewport{max-height:35dvh}',
  'acute_vision_loss_triage_hud.html': visual('.rapd-stage')+'.rapd-stage{min-height:0}',
  'acute_vision_loss_atlas_pro.html': visual('#atlas .atlas-grid')+'#atlas .atlas-grid{max-height:39dvh;overflow:auto}',
  'head-anatomy-lab.html': eyeLab,
  'eye-anatomy-lab-v2.html': eyeLab,
  'eye-lab.html': eyeLab,
  'eye_anatomy_3d_studio.html': '.workspace{flex:1 1 54%;min-height:0}.bottom-dock{flex:0 1 46%;min-height:0;overflow:auto}',
  'slit-lamp-simulation.html': visualPair,
  'synoptophore-simulation.html': visualPair,
  'tonometer-simulation (1).html': visualPair,
  'Synoptophore_Interactive_AR.html': '#workspace{display:contents}main .grid{grid-template-columns:minmax(0,1fr)}'+pin('#workspace > section:has(> #machine)','grid-row:1;max-height:42dvh;overflow:auto;')+'#machine{max-height:30dvh}',
  'synoptophore3d.html': 'body{flex-direction:column}#stage{flex:1;min-height:0;width:100%}body #panel{order:1;width:auto;max-height:48dvh;overflow:auto}',
  'bagolini-simulation.html': pin('main > .card:has(svg[aria-label="ما يراه المريض"])','max-height:46dvh;overflow:auto;'),
  'Bagolini_Interactive_Lecture.html': '.layout{grid-template-columns:minmax(0,1fr)}.layout > .panel:has(> #stage){display:contents}'+visual('#stage','var(--panel, #081827)'),
  'Bagolini_Stage3_3D_Interactive.html': bagolini3d,
  'Bagolini_Stage4_Optical_3D_Lab.html': bagolini3d+visual('#opticalCanvas'),
}

function SimulationFrame({ frameRef, title, src, srcDoc }) {
  const container = useRef(null)
  const [nativeFullscreen, setNativeFullscreen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const fullscreen = nativeFullscreen || expanded
  const arabic = /[؀-ۿ]/.test(title)

  useEffect(() => {
    const syncFullscreen = () => setNativeFullscreen(document.fullscreenElement === container.current)
    document.addEventListener('fullscreenchange', syncFullscreen)
    return () => document.removeEventListener('fullscreenchange', syncFullscreen)
  }, [])

  useEffect(() => {
    if (!expanded) return
    const onKey = event => { if (event.key === 'Escape') setExpanded(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [expanded])

  async function toggleFullscreen() {
    if (expanded) {
      setExpanded(false)
      return
    }
    if (document.fullscreenElement === container.current) {
      await document.exitFullscreen()
      return
    }
    try {
      await container.current.requestFullscreen()
    } catch {
      setExpanded(true)
    }
  }

  return (
    <div ref={container} data-simulation-frame style={{
      minWidth: 0,
      ...(fullscreen ? {display: 'flex', flexDirection: 'column', background: '#101827', width: '100%', height: '100%'} : {}),
      ...(expanded ? {position: 'fixed', inset: 0, zIndex: 2147483647} : {}),
    }}>
      <div style={{display: 'flex', justifyContent: 'end', padding: '8px', flexShrink: 0}}>
        <button type="button" className="nav-btn" aria-pressed={fullscreen}
          style={{minHeight: 44, touchAction: 'manipulation'}} onClick={toggleFullscreen}>
          {fullscreen ? (arabic ? 'خروج من ملء الشاشة' : 'Exit fullscreen') : (arabic ? 'ملء الشاشة' : 'Fullscreen')}
        </button>
      </div>
      <iframe ref={frameRef} title={title} src={src} srcDoc={srcDoc} allowFullScreen
        sandbox="allow-scripts" referrerPolicy="no-referrer"
        style={{display: 'block', width: '100%', border: 0, ...(fullscreen
          ? {height: 0, minHeight: 0, flex: 1} : {height: '78vh', borderRadius: '12px'})}} />
    </div>
  )
}

function LearningFrame({ title, file }) {
  const frameRef = useRef(null)
  const [document, setDocument] = useState(null)
  const url = import.meta.env.BASE_URL + file

  useEffect(() => {
    const controller = new AbortController()
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const load = async () => {
        try {
          const response = await fetch(url, { signal: controller.signal })
          if (!response.ok) throw new Error('Simulation file unavailable')
          const source = await response.text()
          if (!/<head(?:\s[^>]*)?>/i.test(source)) throw new Error('Missing simulation head')
          const style = 'html{scroll-padding-top:48dvh}' + pin('[data-orbit-model]', 'max-height:46dvh;overflow:auto;') + (rulesByFile[file] ?? '')
          const base = new URL('.', new URL(url, window.location.href)).href
          const html = source.replace(/<head(?:\s[^>]*)?>/i, tag => tag + '<base href="' + base + '">')
            .replace(/<\/head>/i, tag => '<style id="orbit-model-layout">' + style + '</style>' + tag)
          if (!controller.signal.aborted) setDocument({ url, html })
        } catch {
          if (!controller.signal.aborted) setDocument({ url })
        }
      }
      void load()
    })
    observer.observe(frameRef.current)
    return () => {
      observer.disconnect()
      controller.abort()
    }
  }, [file, url])

  const loaded = document?.url === url ? document : null
  return (
    <SimulationFrame
      frameRef={frameRef}
      title={title}
      src={loaded && !loaded.html ? url : undefined}
      srcDoc={loaded?.html}
    />
  )
}

const sectionIcons = {
  stage: 'M2 12l14-7 14 7-14 7Z M7 15v7c5 5 13 5 18 0v-7 M29 13v9',
  semester: 'M5 7h22v21H5z M5 13h22 M10 4v6 M22 4v6 M10 18h3 M19 18h3 M10 23h3',
  subject: 'M16 9c-4-4-9-4-13-3v19c4-1 9-1 13 3 4-4 9-4 13-3V6c-4-1-9-1-13 3Z M16 9v19',
  home: 'M4 15 16 4l12 11 M7 13v15h7v-8h4v8h7V13',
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

function CourseActivityCards({ items, onOpen, panel, t }) {
  return (
    <div dir="rtl" style={{display: 'grid', gap: '12px',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 145px), 1fr))'}}>
      {items.map(({name, label = name, icon = name, available, disabled = false}) => (
        <button key={icon} type="button" disabled={disabled} onClick={() => onOpen(name)}
          style={{display: 'grid', justifyItems: 'center', alignContent: 'center', gap: '9px',
            minHeight: '124px', padding: '12px 8px', borderRadius: '16px',
            ...panel, cursor: disabled ? 'default' : 'pointer', font: 'inherit'}}>
          <OrbitIcon path={activityIcons[icon]} />
          <strong>{t(label)}</strong>
          <small style={{color: available ? 'var(--accent-teal, #8ff0cd)' : 'var(--text-secondary, #cbd5e1)'}}>
            {t(available ? 'محتوى متاح' : 'سيضاف لاحقاً')}
          </small>
        </button>
      ))}
    </div>
  )
}

function TrialLensCard({t}) {
  return (
    <div style={{position: 'relative', overflow: 'hidden', aspectRatio: '1536 / 562',
      marginBottom: '12px', background: '#041327', borderRadius: '16px'}}>
      <img src={import.meta.env.BASE_URL + 'trial-lens-card.png'}
        alt={t('مجموعة العدسات التجريبية. تُستخدم لاختيار قوة العدسة أثناء فحص النظر.')}
        width="1536" height="1024"
        style={{position: 'absolute', top: '-22.78%', left: 0, display: 'block', width: '100%', height: 'auto'}} />
    </div>
  )
}

function renderCourseActivity(subject, activity, grid, t, semester) {
  if (subject === 'تشريح العين' && semester === 0) {
    if (activity === 'المحاكاة العملية') {
      return <LearningFrame title={t('أطلس تشريح العين ووظائفها')} file="atlas-eye.html" />
    }
    return activity === 'الفيديوهات التعليمية' ? (
      <div style={grid}>
        {[
          ['فيديو تشريح العين 1', 'IMG_4603.MP4'],
          ['فيديو تشريح العين 2', 'IMG_4597.MP4'],
        ].map(([title, file]) => (
          <figure key={file} style={{margin: 0, minWidth: 0}}>
            <figcaption>{t(title)}</figcaption>
            <video aria-label={t(title)} controls playsInline preload="metadata" style={{width: '100%', maxHeight: '70vh'}}>
              <source src={import.meta.env.BASE_URL + file} type="video/mp4" />
            </video>
          </figure>
        ))}
      </div>
    ) : null
  }

  if (subject === 'أخطاء الانكسار 1' && activity === 'المحاكاة العملية') {
    return <LearningFrame title={t('محاكاة منظار الشبكية')} file="ophthalmoscope.html" />
  }

  if ((subject === 'الأحياء 1' || subject === 'الأحياء 2') && activity === 'المحاكاة العملية') {
    return (
      <>
        <a href="https://app.astra-ai.co/en-US/lab/human-body-3d" target="_blank" rel="noopener noreferrer">
          {t('أطلس جسم الإنسان ثلاثي الأبعاد (Astra AI)')}
        </a>
        {subject === 'الأحياء 1' && [
          ['أطلس جسم الإنسان ثلاثي الأبعاد', 'human_body_3d_atlas_pro.html'],
          ['أطلس الدماغ ثلاثي الأبعاد', 'atlas-brain.html'],
          ['محاكاة التشريح وجهاز التحليل المخبري', 'integrated_body_and_lab_simulation.html'],
        ].map(([title, file]) => (
          <details key={file} name="biology-simulations">
            <summary style={{cursor: 'pointer', padding: '12px'}}>{t(title)}</summary>
            <LearningFrame title={t(title)} file={file} />
          </details>
        ))}
      </>
    )
  }

  if (subject === 'مبادئ الكيمياء' && activity === 'المحاكاة العملية') {
    return [
      ['محاكاة جهاز cobas e 411 ثلاثية الأبعاد', 'cobas-e411-simulator.html'],
      ['مختبر ELISA الافتراضي ثلاثي الأبعاد', 'elisa_3d_laboratory_system.html'],
      ['مختبر ELISA التفاعلي — الإصدار الرابع (V4)', 'elisa-lab-v4.html'],
      ['محاكاة جهاز cobas integra 400 plus ثلاثية الأبعاد', 'roche_cobas_integra_400_plus_interactive_3d_medical_laboratory_simulator.html'],
    ].map(([title, file]) => (
      <details key={file} name="chemistry-simulations">
        <summary style={{cursor: 'pointer', padding: '12px'}}>{t(title)}</summary>
        <LearningFrame title={t(title)} file={file} />
      </details>
    ))
  }

  if (subject === 'الحول 1') {
    if (activity === 'المحاضرات النظرية') {
      return (
        <a href={import.meta.env.BASE_URL + 'esotropias.pdf'} target="_blank" rel="noopener">
          {t('الحول الإنسي (PDF)')}
        </a>
      )
    }
    if (activity === 'المحاكاة العملية') {
      return (
        <>
          {[
            ['الأطلس التفاعلي للحول الإنسي', 'esotropias_interactive_atlas.html'],
            ['محاكاة الحول الداخلي', 'esotropia-sim.html'],
            ['مختبر الحول الإنسي 3D / 4D', 'Esotropia_Lab_Pro_3D_4D.html'],
            ['مختبر الحول الإنسي المصوّر 3D / 4D', 'Esotropia_Visual_Lab_Embedded_Diagrams.html'],
          ].map(([title, file], index) => (
            <details key={file} name="strabismus-simulations" open={index === 0}>
              <summary style={{cursor: 'pointer', padding: '12px'}}>{t(title)}</summary>
              <LearningFrame title={t(title)} file={file} />
            </details>
          ))}
        </>
      )
    }
  }

  return activity === 'الفيديوهات التعليمية' && subject === 'النظارات الطبية 1' ? (
    <>
      <h3>{t("صور مجموعة العدسات التجريبية")}</h3>
      <div style={grid}>
        {trialLensImages.map(([file, title]) => (
          <figure key={file} style={{margin: 0}}>
            <a
              href={import.meta.env.BASE_URL + 'trial-lens-images/' + file}
              target="_blank"
              rel="noopener"
              aria-label={t(title)}
            >
              <img
                src={import.meta.env.BASE_URL + 'trial-lens-images/' + file}
                alt={t(title)}
                loading="lazy"
                style={{display: 'block', width: '100%', borderRadius: '12px'}}
              />
            </a>
            <figcaption style={{marginTop: '8px'}}>{t(title)}</figcaption>
          </figure>
        ))}
      </div>
    </>
  ) : activity === 'الفيديوهات التعليمية' && subject === 'الأجهزة البصرية 2' ? (
    <figure style={{margin: 0}}>
      <figcaption style={{marginBottom: '12px'}}>{t("نظارات باغوليني المخطّطة (فيديو صامت)")}</figcaption>
      <video
        aria-label={t("الفيديو التعليمي لنظارات باغوليني المخطّطة")}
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
    >{t("مجموعة العدسات التجريبية المصوّرة (PDF)")}</a>
  ) : activity === 'المحاضرات النظرية' && subject === 'الصحة العينية 2' ? (
    <ol style={{textAlign: 'start', maxWidth: '32rem', marginInline: 'auto'}}>
      {[
        ['فقدان البصر التدريجي (PDF)', 'Gradual_Visual_Loss.pdf'],
        ['الفرز السريري لفقدان البصر الحاد (PDF)', 'Acute_Vision_Loss_Triage_HUD.pdf'],
        ['الصحة العينية — العملي 2 (PowerPoint)', 'pract 2 ey health (1).pptx'],
      ].map(([title, file]) => (
        <li key={file} style={{marginBlock: '10px'}}>
          <a href={import.meta.env.BASE_URL + file} target="_blank" rel="noopener">{t(title)}</a>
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
          <summary style={{cursor: 'pointer', padding: '12px'}}>{t(title)}</summary>
          <LearningFrame title={t(title)} file={file} />
        </details>
      ))}
    </>
  ) : activity === 'المحاكاة العملية' && subject === 'تشريح الرأس والرقبة' ? (
    <LearningFrame title={t("مختبر تشريح الرأس")} file="head-anatomy-lab.html" />
  ) : activity === 'المحاكاة العملية' && subject === 'تشريح العين' ? (
    <>
      <details name="eye-anatomy-simulations" open>
        <summary style={{cursor: 'pointer', padding: '12px'}}>{t("استوديو تشريح العين ثلاثي الأبعاد")}</summary>
        <LearningFrame title={t("استوديو تشريح العين ثلاثي الأبعاد")} file="eye_anatomy_3d_studio.html" />
      </details>
      <details name="eye-anatomy-simulations">
        <summary style={{cursor: 'pointer', padding: '12px'}}>{t("مختبر تشريح العين")}</summary>
        <LearningFrame title={t("مختبر تشريح العين")} file="eye-lab.html" />
      </details>
      <details name="eye-anatomy-simulations">
        <summary style={{cursor: 'pointer', padding: '12px'}}>{t("مختبر تشريح العين — النسخة الجديدة")}</summary>
        <LearningFrame title={t("مختبر تشريح العين — النسخة الجديدة")} file="eye-anatomy-lab-v2.html" />
      </details>
    </>
  ) : activity === 'المحاكاة العملية' && subject === 'البدائل العينية 1' ? (
    <LearningFrame title={t("مختبر باغوليني البصري 3D")} file="Bagolini_Stage4_Optical_3D_Lab.html" />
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
            <summary style={{cursor: 'pointer', padding: '12px'}}>{t(title)}</summary>
            <LearningFrame title={t(title)} file={file} />
          </details>
        ))}
      </>
    ) : (
      <LearningFrame title={t("محاكاة المصباح الشقي")} file="slit-lamp-simulation.html" />
    )
  ) : null
}

const colleges = [
  ['dentistry', 'كلية طب الأسنان', 'College of Dentistry', '🦷', []],
  ['pharmacy', 'كلية الصيدلة', 'College of Pharmacy', '💊', []],
  ['nursing', 'كلية التمريض', 'College of Nursing', '🩺', []],
  ['health-tech', 'الكلية التقنية الطبية والصحية', 'Technical College of Medical and Health Techniques', '🔬', [3, 1, 2, 0]],
  ['engineering', 'كلية الهندسة', 'College of Engineering', '⚙️', [
    ['هندسة كيميائية وتكرير النفط والغاز', 'Chemical Engineering and Oil & Gas Refining'],
    ['هندسة الأمن السيبراني', 'Cybersecurity Engineering'],
  ]],
  ['technical-engineering', 'الكلية التقنية الهندسية', 'Technical Engineering College', '🛠️', [
    ['هندسة تقنيات الأجهزة الطبية', 'Medical Instrumentation Engineering Technology'],
  ]],
  ['science', 'كلية العلوم', 'College of Science', '🧪', [
    ['علوم الفيزياء الطبية', 'Medical Physics'], ['علوم الأدلة الجنائية', 'Forensic Science'],
    ['علوم الأمن السيبراني', 'Cybersecurity Science'], ['علوم الذكاء الاصطناعي', 'Artificial Intelligence Science'],
  ]],
  ['education', 'كلية التربية', 'College of Education', '📚', [
    ['اللغة الإنجليزية', 'English Language'], ['الرياضيات', 'Mathematics'], ['الكيمياء', 'Chemistry'],
  ]],
  ['sports', 'كلية التربية البدنية وعلوم الرياضة', 'College of Physical Education and Sport Sciences', '🏃', []],
]

function UniversityHome({ college, language }) {
  const english = language === 'en'
  const university = english ? 'Al-Zahrawi University' : 'جامعة الزهراوي'
  const platform = english ? 'University Simulation Platform' : 'منصة المحاكاة الجامعية'
  const names = college?.[4]
  const cardStyle = {textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'start'}
  return (
    <main className="v2-home-content v2-course-content" style={{padding: '24px 16px 40px'}}>
      <section className="hero-section">
        {college && <a href={routeLink([])}>{english ? 'All colleges' : 'جميع الكليات'}</a>}
        <h2>{college ? college[english ? 2 : 1] : university}</h2>
        <p>{college ? (english ? 'Simulation library' : 'مكتبة المحاكاة') : platform}</p>
      </section>
      {college ? (
        names.length === 0 ? <p role="status">{english ? 'No simulations have been published for this college yet.' : 'لم تُنشر محاكاة لهذه الكلية بعد.'}</p> : (
          <section className="departments-grid" aria-label={english ? 'Departments' : 'الأقسام'}>
            {names.map(item => {
              if (typeof item === 'number') {
                const { name, en, icon } = departments[item]
                return <a key={item} className="dept-card" style={cardStyle} href={routeLink([item])}>
                  <span aria-hidden="true">{icon}</span><h3>{english ? en : name}</h3>
                  <p>{item === 0 ? (english ? 'Open the curriculum' : 'فتح المنهج والمحاكاة') : (english ? 'Curriculum coming later' : 'سيضاف المنهج لاحقاً')}</p>
                </a>
              }
              return <article key={item[0]} className="dept-card" style={cardStyle}>
                <h3>{item[english ? 1 : 0]}</h3><p>{english ? 'Simulations coming later' : 'ستُضاف المحاكاة لاحقاً'}</p>
              </article>
            })}
          </section>
        )
      ) : (
        <section className="departments-grid" aria-label={english ? 'University colleges' : 'كليات الجامعة'}>
          {colleges.map(([id, arabic, englishName, icon]) => (
            <a key={id} className="dept-card" style={cardStyle} href={routeLink(['college', id])}>
              <span aria-hidden="true" style={{fontSize: '1.7rem'}}>{icon}</span>
              <h3>{english ? englishName : arabic}</h3>
            </a>
          ))}
        </section>
      )}
    </main>
  )
}

export default function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem('orbit-language') === 'en' ? 'en' : 'ar')
  const t = language === 'en' ? englishLabel : label => label

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'en' ? 'ltr' : 'rtl'
  }, [language])

  function changeLanguage(next) {
    localStorage.setItem('orbit-language', next)
    setLanguage(next)
  }

  const hash = useSyncExternalStore(subscribeToRoute, readRoute)
  const route = parseRoute(hash)
  const selectedCollege = colleges.find(([id]) => hash === routeLink(['college', id]))
  const [department = null, stage = null, semester = null, subject = null, activity = null] = route
  const routeLabels = [language === 'en' ? departments[department]?.en : departments[department]?.name,
    t(stages[stage]), t(semesters[semester]), t(subject), t(activity)]

  const panel = {
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-color)',
    borderRadius: '20px',
    boxShadow: 'var(--card-shadow)',
  }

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
    navigate(route.length === 1 ? ['college', 'health-tech'] : route.slice(0, -1))
  }

  const homeHref = routeLink([])
  const courseContent = (
      <section className="v2-course-content" style={{
        maxWidth: '1120px',
        margin: 'auto',
        padding: '25px 20px'
      }}>

        {department !== null && (
          <button style={{
            ...card, width: 'auto', padding: '10px 25px'
          }} onClick={goBack}>
            {t('العودة →')}
          </button>
        )}

        {route.length > 0 && (
          <nav aria-label={t('المسار الدراسي')} style={{margin: '16px 0 24px'}}>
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
            {department === 0 && <CourseSearch card={card} grid={grid} t={t} />}
            <h2>{t("اختر المرحلة الدراسية")}</h2>
            <div style={grid}>
              {stages.map((s, i) => (
                <button key={i} style={card}
                  onClick={() => navigate([...route, i])}>
                  <OrbitIcon path={sectionIcons.stage} />
                  <h2>{t(s)}</h2>
                  <p>{t("الفصل الأول والثاني")}</p>
                </button>
              ))}
            </div>
          </>
        )}

        {stage !== null && semester === null && (
          <>
            <h2>{t("اختر الفصل الدراسي")}</h2>
            <div style={grid}>
              {semesters.map((s, i) => (
                <button key={i} style={card}
                  onClick={() => navigate([...route, i])}>
                  <OrbitIcon path={sectionIcons.semester} />
                  <h2>{t(s)}</h2>
                  <p>{department === 0
                    ? curriculum[stage][i].length + t(' مواد دراسية')
                    : t('سيضاف المنهاج لاحقاً')}</p>
                </button>
              ))}
            </div>
          </>
        )}

        {semester !== null && subject === null && (
          <>
            <h2>{t("المواد الدراسية")}</h2>
            {department === 0 ? (
              <div style={grid}>
                {curriculum[stage][semester].map((s, i) => (
                  <button key={i} style={card}
                    onClick={() => navigate([...route, s])}>
                    <OrbitIcon path={sectionIcons.subject} />
                    <h3>{t(s)}</h3>
                    <p style={{color: 'var(--text-secondary)'}}>{t("فتح المادة")}</p>
                  </button>
                ))}
              </div>
            ) : (
              <p>{t("سيتم إضافة منهاج هذا القسم لاحقاً.")}</p>
            )}
          </>
        )}

        {subject !== null && activity === null && (
          <>
            <h2>{t(subject)}</h2>
            {subject === 'النظارات الطبية 1' && <TrialLensCard t={t} />}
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
                    && renderCourseActivity(subject, name, grid, t, semester) !== null,
                })),
              ]}
              panel={panel}
              t={t}
              onOpen={name => navigate([...route, name])}
            />
          </>
        )}

        {activity !== null && (
          <div style={{...card, cursor: 'default'}}>
            <h2>{t(activity)}</h2>
              {renderCourseActivity(subject, activity, grid, t, semester) ?? (
                <p>{t("سيضاف المحتوى التعليمي الخاص بهذه المادة لاحقاً.")}</p>
              )}
          </div>
        )}

      </section>
  )

  return (
    <>
      <DesktopNotice />
      <OrbitV2Shell homeHref={homeHref} language={language} onLanguageChange={changeLanguage}>
        {department === null ? (
          <UniversityHome college={selectedCollege} language={language} />
        ) : (
          <main key={hash} style={{textAlign: 'center'}}>{courseContent}</main>
        )}
      </OrbitV2Shell>
    </>
  )
}
