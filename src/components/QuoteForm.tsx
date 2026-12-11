import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Lock, Pencil } from 'lucide-react'
import { SYSTEMS, getSystem } from '../data/systems'
import { DEMO_MODE, EMAIL_RE, PHONE_RE, submitInquiry, type InquiryResult } from '../lib/inquiry'
import { prefersReducedMotion } from '../lib/gsap'
import { ChoiceGroup, SelectField, TextArea, TextField } from './form/Field'
import { Img } from './Img'
import './quote.css'

/* ------------------------------------------------------------------ Options */
const PROJECT_TYPES = [
  { value: 'new', label: 'New commercial greenhouse', detail: 'A new facility on a new or existing site' },
  { value: 'expansion', label: 'Greenhouse expansion', detail: 'Adding area to an existing operation' },
  { value: 'modernization', label: 'Greenhouse modernization', detail: 'Upgrading structure, covering or systems' },
  { value: 'technology', label: 'Technology integration', detail: 'Climate, lighting, irrigation or data systems' },
  { value: 'research', label: 'Research or institutional facility', detail: 'Trials, education or research compartments' },
]
const AREAS = ['Under 0.5 ha (≈ 1.2 acres)', '0.5 – 2 ha', '2 – 5 ha', '5 – 10 ha', '10 – 25 ha', 'Over 25 ha', 'Not sure yet']
const CROPS = ['Tomatoes', 'Peppers', 'Cucumbers', 'Leafy greens', 'Herbs', 'Berries', 'Ornamentals', 'Nursery stock', 'Research crops', 'Other']
const TECH = ['Climate control', 'Heating', 'Cooling', 'Supplemental lighting', 'Irrigation & fertigation', 'Energy & screens', 'Sensors & data', 'Automation & logistics']
const TIMELINES = ['Within 6 months', '6 – 12 months', '12 – 24 months', 'More than 24 months', 'Exploring options']
const BUDGETS = ['Under $1M', '$1M – $5M', '$5M – $15M', '$15M – $50M', 'Over $50M', 'Not defined yet']
const STAGES = [
  { value: 'idea', label: 'Early idea', detail: 'Exploring whether a project makes sense' },
  { value: 'feasibility', label: 'Feasibility', detail: 'Evaluating sites, crops and business case' },
  { value: 'funded', label: 'Funded / approved', detail: 'Budget or approval in place' },
  { value: 'tender', label: 'Ready to tender', detail: 'Requirements defined, comparing partners' },
]
const EXISTING_AGE = ['Under 10 years', '10 – 20 years', '20 – 30 years', 'Over 30 years', 'Unknown']
const INSTITUTIONS = ['University', 'Public research institute', 'Private R&D', 'School / education', 'Other']

const STEPS = ['Project type', 'Project details', 'Timeline & budget', 'Contact', 'Review'] as const

interface Data {
  type: string
  location: string
  area: string
  crops: string[]
  cropOther: string
  system: string
  tech: string[]
  existingArea: string
  existingAge: string
  institution: string
  timeline: string
  budget: string
  stage: string
  name: string
  company: string
  email: string
  phone: string
  details: string
  consent: boolean
}

const EMPTY: Data = {
  type: '',
  location: '',
  area: '',
  crops: [],
  cropOther: '',
  system: '',
  tech: [],
  existingArea: '',
  existingAge: '',
  institution: '',
  timeline: '',
  budget: '',
  stage: '',
  name: '',
  company: '',
  email: '',
  phone: '',
  details: '',
  consent: false,
}

type Errors = Partial<Record<keyof Data, string>>

const label = (list: { value: string; label: string }[], v: string) => list.find((o) => o.value === v)?.label ?? v

function validate(step: number, d: Data): Errors {
  const e: Errors = {}
  if (step === 0 && !d.type) e.type = 'Choose the type of project.'
  if (step === 1) {
    if (d.location.trim().length < 2) e.location = 'Enter a region, state or country.'
    if (!d.area) e.area = 'Choose an approximate growing area.'
    if (d.crops.length === 0) e.crops = 'Select at least one crop.'
    if (d.crops.includes('Other') && !d.cropOther.trim()) e.cropOther = 'Tell us which other crops.'
    if (!d.system) e.system = 'Choose a system or “Not sure yet”.'
    if (d.type === 'research' && !d.institution) e.institution = 'Choose the type of institution.'
  }
  if (step === 2) {
    if (!d.timeline) e.timeline = 'Choose a desired timeline.'
    if (!d.budget) e.budget = 'Choose a budget range.'
    if (!d.stage) e.stage = 'Choose your current planning stage.'
  }
  if (step === 3) {
    if (d.name.trim().length < 2) e.name = 'Enter your full name.'
    if (d.company.trim().length < 2) e.company = 'Enter your company or organisation.'
    if (!EMAIL_RE.test(d.email.trim())) e.email = 'Enter a valid email address, like name@company.com.'
    if (d.phone.trim() && !PHONE_RE.test(d.phone.trim())) e.phone = 'Use digits, spaces and + ( ) - only.'
    if (!d.consent) e.consent = 'Please confirm you understand how this form works.'
  }
  return e
}

/* ------------------------------------------------------------------ Component */
export function QuoteForm({ initialSystem }: { initialSystem?: string }) {
  const [step, setStep] = useState(0)
  const [d, setD] = useState<Data>(() => ({ ...EMPTY, system: getSystem(initialSystem) ? initialSystem! : '' }))
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle')
  const [result, setResult] = useState<InquiryResult | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const errorRef = useRef<HTMLDivElement>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setD((cur) => ({ ...cur, [k]: v }))
    if (errors[k]) setErrors((cur) => ({ ...cur, [k]: undefined }))
  }
  const toggleIn = (k: 'crops' | 'tech', v: string) =>
    set(k, d[k].includes(v) ? d[k].filter((x) => x !== v) : [...d[k], v])

  // Move focus to the step heading after each step change.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const top = topRef.current
    if (top && top.getBoundingClientRect().top < 0) {
      top.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    }
    headingRef.current?.focus({ preventScroll: true })
  }, [step, status])

  const errorList = Object.entries(errors).filter(([, v]) => v) as [keyof Data, string][]

  const next = () => {
    const e = validate(step, d)
    setErrors(e)
    if (Object.keys(e).length) {
      requestAnimationFrame(() => errorRef.current?.focus())
      return
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }

  const back = () => {
    setErrors({})
    setStep((s) => Math.max(0, s - 1))
  }

  const submit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (step < STEPS.length - 1) return next()
    for (let s = 0; s < 4; s++) {
      const e = validate(s, d)
      if (Object.keys(e).length) {
        setErrors(e)
        setStep(s)
        return
      }
    }
    setStatus('sending')
    const fields: Record<string, string | string[]> = {}
    Object.entries(d).forEach(([k, v]) => {
      if (typeof v === 'boolean') fields[k] = v ? 'yes' : 'no'
      else fields[k] = v
    })
    const res = await submitInquiry({ kind: 'project', submittedAt: new Date().toISOString(), fields })
    setResult(res)
    setStatus(res.ok ? 'done' : 'failed')
  }

  const reset = () => {
    setD(EMPTY)
    setErrors({})
    setResult(null)
    setStatus('idle')
    setStep(0)
  }

  const sys = getSystem(d.system)
  const summary = useMemo(
    () => [
      { k: 'Project', v: d.type ? label(PROJECT_TYPES, d.type) : '' },
      { k: 'Location', v: d.location },
      { k: 'Area', v: d.area },
      { k: 'Crops', v: d.crops.map((c) => (c === 'Other' && d.cropOther ? d.cropOther : c)).join(', ') },
      { k: 'System', v: sys ? `${sys.code} ${sys.name}` : d.system === 'unsure' ? 'Not sure yet' : '' },
      { k: 'Timeline', v: d.timeline },
      { k: 'Budget', v: d.budget },
    ],
    [d, sys],
  )

  /* ---------------------------------------------------------------- Done */
  if (status === 'done' && result) {
    return (
      <div className="qf qf--done" ref={topRef}>
        <div className="qf-done">
          <span className="qf-done__check" aria-hidden="true">
            <Check size={28} strokeWidth={1.6} />
          </span>
          <p className="mono accent">{result.demo ? 'Demo submission complete' : 'Inquiry received'}</p>
          <h2 ref={headingRef} tabIndex={-1} className="h2">
            Thank you, {d.name.split(' ')[0]}.
          </h2>
          <p className="lead">
            {result.demo
              ? 'Your project brief was assembled successfully. Because this is a portfolio demonstration, it was not sent or stored anywhere.'
              : 'Your project brief has been sent. A project engineer will review it and reply by email.'}
          </p>
          <dl className="qf-done__ref">
            <div>
              <dt className="mono muted">Reference</dt>
              <dd className="mono">{result.reference}</dd>
            </div>
            <div>
              <dt className="mono muted">Configuration</dt>
              <dd>{summary.filter((s) => s.v).map((s) => s.v).slice(0, 3).join(' · ')}</dd>
            </div>
          </dl>
          <div className="qf-done__next">
            <p className="mono muted">In a live deployment, what happens next</p>
            <ol role="list">
              <li>
                <span className="mono accent">01</span> Brief reviewed by a project engineer
              </li>
              <li>
                <span className="mono accent">02</span> Discovery call to clarify goals and site
              </li>
              <li>
                <span className="mono accent">03</span> Feasibility outline and next steps
              </li>
            </ol>
          </div>
          <div className="btn-row">
            <button type="button" className="btn btn--primary" onClick={reset}>
              <span className="btn__label">Start a new brief</span>
            </button>
            <Link to="/projects" className="btn btn--text">
              <span className="btn__label">Explore concept projects</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  /* ---------------------------------------------------------------- Steps */
  const progress = (step / (STEPS.length - 1)) * 100

  return (
    <div className="qf" ref={topRef}>
      <div className="qf__main">
        {DEMO_MODE && (
          <p className="qf__demo">
            <span className="tag">Demo mode</span>
            Nothing you enter leaves your browser. Submissions are simulated and not stored.
          </p>
        )}

        <nav className="qf-steps" aria-label="Form progress">
          <div className="qf-steps__bar" aria-hidden="true">
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <ol role="list">
            {STEPS.map((s, i) => (
              <li key={s} className={i === step ? 'is-current' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}>
                <span className="qf-steps__n" aria-hidden="true">
                  {i < step ? <Check size={12} strokeWidth={2.4} /> : `0${i + 1}`}
                </span>
                <span className="qf-steps__label">
                  <span className="sr-only">Step {i + 1} of {STEPS.length}: </span>
                  {s}
                  {i < step && <span className="sr-only"> (completed)</span>}
                </span>
              </li>
            ))}
          </ol>
        </nav>

        <form className="qf__form" onSubmit={submit} noValidate aria-labelledby="qf-step-title">
          <div className="qf__head">
            <p className="mono muted">
              Step {step + 1} / {STEPS.length}
            </p>
            <h2 id="qf-step-title" ref={headingRef} tabIndex={-1} className="h3">
              {
                [
                  'What kind of project is this?',
                  'Tell us about the project.',
                  'Timeline and budget.',
                  'How can we reach you?',
                  'Review your project brief.',
                ][step]
              }
            </h2>
          </div>

          {errorList.length > 0 && (
            <div className="qf__errors" ref={errorRef} tabIndex={-1} role="alert">
              <p>
                <strong>
                  {errorList.length === 1 ? 'One field needs attention' : `${errorList.length} fields need attention`}
                </strong>
              </p>
              <ul>
                {errorList.map(([k, msg]) => (
                  <li key={k}>
                    <a
                      href={`#${k}`}
                      onClick={(e) => {
                        e.preventDefault()
                        const el =
                          document.getElementById(k) ??
                          document.querySelector<HTMLElement>(`[name="${k}"]`)
                        el?.focus()
                      }}
                    >
                      {msg}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="qf__step" key={step}>
            {step === 0 && (
              <ChoiceGroup
                name="type"
                legend="Project type"
                type="radio"
                required
                columns={1}
                options={PROJECT_TYPES}
                value={d.type}
                onChange={(v) => set('type', v)}
                error={errors.type}
              />
            )}

            {step === 1 && (
              <div className="qf__fields">
                <TextField
                  id="location"
                  label="Project location"
                  required
                  value={d.location}
                  onChange={(v) => set('location', v)}
                  autoComplete="address-level1"
                  hint="Region, state or country is enough."
                  placeholder="e.g. Central Arizona, USA"
                  error={errors.location}
                />
                <SelectField
                  id="area"
                  label="Estimated growing area"
                  required
                  value={d.area}
                  onChange={(v) => set('area', v)}
                  options={AREAS.map((a) => ({ value: a, label: a }))}
                  error={errors.area}
                />
                {(d.type === 'expansion' || d.type === 'modernization') && (
                  <div className="qf__conditional">
                    <p className="mono accent">Existing facility</p>
                    <TextField
                      id="existingArea"
                      label="Existing greenhouse area"
                      value={d.existingArea}
                      onChange={(v) => set('existingArea', v)}
                      placeholder="e.g. 4 ha glass"
                    />
                    <SelectField
                      id="existingAge"
                      label="Age of existing structure"
                      value={d.existingAge}
                      onChange={(v) => set('existingAge', v)}
                      options={EXISTING_AGE.map((a) => ({ value: a, label: a }))}
                    />
                  </div>
                )}
                {d.type === 'research' && (
                  <div className="qf__conditional">
                    <p className="mono accent">Institution</p>
                    <SelectField
                      id="institution"
                      label="Type of institution"
                      required
                      value={d.institution}
                      onChange={(v) => set('institution', v)}
                      options={INSTITUTIONS.map((a) => ({ value: a, label: a }))}
                      error={errors.institution}
                    />
                  </div>
                )}
                <ChoiceGroup
                  name="crops"
                  legend="Intended crops"
                  type="checkbox"
                  required
                  columns={3}
                  hint="Select all that apply."
                  options={CROPS.map((c) => ({ value: c, label: c }))}
                  value={d.crops}
                  onChange={(v) => toggleIn('crops', v)}
                  error={errors.crops}
                />
                {d.crops.includes('Other') && (
                  <TextField
                    id="cropOther"
                    label="Other crops"
                    required
                    value={d.cropOther}
                    onChange={(v) => set('cropOther', v)}
                    error={errors.cropOther}
                  />
                )}
                <ChoiceGroup
                  name="system"
                  legend="Preferred greenhouse system"
                  type="radio"
                  required
                  columns={2}
                  options={[
                    ...SYSTEMS.map((s) => ({ value: s.slug, label: s.name, code: s.code, detail: s.tagline })),
                    { value: 'unsure', label: 'Not sure yet', detail: 'We will recommend a starting point' },
                  ]}
                  value={d.system}
                  onChange={(v) => set('system', v)}
                  error={errors.system}
                />
                <ChoiceGroup
                  name="tech"
                  legend="Required technology"
                  type="checkbox"
                  columns={2}
                  options={TECH.map((c) => ({ value: c, label: c }))}
                  value={d.tech}
                  onChange={(v) => toggleIn('tech', v)}
                />
              </div>
            )}

            {step === 2 && (
              <div className="qf__fields">
                <div className="qf__row">
                  <SelectField
                    id="timeline"
                    label="Desired construction timeline"
                    required
                    value={d.timeline}
                    onChange={(v) => set('timeline', v)}
                    options={TIMELINES.map((a) => ({ value: a, label: a }))}
                    error={errors.timeline}
                  />
                  <SelectField
                    id="budget"
                    label="Estimated budget range (USD)"
                    required
                    value={d.budget}
                    onChange={(v) => set('budget', v)}
                    options={BUDGETS.map((a) => ({ value: a, label: a }))}
                    error={errors.budget}
                  />
                </div>
                <ChoiceGroup
                  name="stage"
                  legend="Current planning stage"
                  type="radio"
                  required
                  columns={2}
                  options={STAGES}
                  value={d.stage}
                  onChange={(v) => set('stage', v)}
                  error={errors.stage}
                />
              </div>
            )}

            {step === 3 && (
              <div className="qf__fields">
                <div className="qf__row">
                  <TextField id="name" label="Full name" required value={d.name} onChange={(v) => set('name', v)} autoComplete="name" error={errors.name} />
                  <TextField
                    id="company"
                    label="Company name"
                    required
                    value={d.company}
                    onChange={(v) => set('company', v)}
                    autoComplete="organization"
                    error={errors.company}
                  />
                </div>
                <div className="qf__row">
                  <TextField
                    id="email"
                    label="Business email"
                    required
                    type="email"
                    inputMode="email"
                    value={d.email}
                    onChange={(v) => set('email', v)}
                    autoComplete="email"
                    error={errors.email}
                  />
                  <TextField
                    id="phone"
                    label="Phone number"
                    type="tel"
                    inputMode="tel"
                    value={d.phone}
                    onChange={(v) => set('phone', v)}
                    autoComplete="tel"
                    error={errors.phone}
                  />
                </div>
                <TextArea
                  id="details"
                  label="Additional project details"
                  value={d.details}
                  onChange={(v) => set('details', v)}
                  placeholder="Site conditions, existing infrastructure, goals, questions…"
                />
                <div className={`consent ${errors.consent ? 'has-error' : ''}`}>
                  <label className="consent__label">
                    <input
                      id="consent"
                      type="checkbox"
                      checked={d.consent}
                      onChange={(e) => set('consent', e.target.checked)}
                      aria-invalid={errors.consent ? true : undefined}
                      aria-describedby={errors.consent ? 'consent-error' : 'consent-hint'}
                    />
                    <span className="choice__mark choice__mark--box" aria-hidden="true" />
                    <span>
                      I understand this is a portfolio demonstration{DEMO_MODE ? ' and that my answers are not sent or stored' : ''}.
                    </span>
                  </label>
                  <p id="consent-hint" className="field__hint">
                    <Lock size={12} aria-hidden="true" /> See the <Link to="/privacy">privacy explanation</Link>.
                  </p>
                  {errors.consent && (
                    <p id="consent-error" className="field__error">
                      {errors.consent}
                    </p>
                  )}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="qf-review">
                {[
                  {
                    title: 'Project type',
                    to: 0,
                    rows: [['Type', label(PROJECT_TYPES, d.type)]],
                  },
                  {
                    title: 'Project details',
                    to: 1,
                    rows: [
                      ['Location', d.location],
                      ['Growing area', d.area],
                      ['Crops', summary[3].v],
                      ['System', summary[4].v],
                      ['Technology', d.tech.join(', ') || '—'],
                      ...(d.existingArea || d.existingAge ? [['Existing facility', [d.existingArea, d.existingAge].filter(Boolean).join(', ')]] : []),
                      ...(d.institution ? [['Institution', d.institution]] : []),
                    ],
                  },
                  {
                    title: 'Timeline & budget',
                    to: 2,
                    rows: [
                      ['Timeline', d.timeline],
                      ['Budget', d.budget],
                      ['Planning stage', label(STAGES, d.stage)],
                    ],
                  },
                  {
                    title: 'Contact',
                    to: 3,
                    rows: [
                      ['Name', d.name],
                      ['Company', d.company],
                      ['Email', d.email],
                      ['Phone', d.phone || '—'],
                      ['Details', d.details || '—'],
                    ],
                  },
                ].map((g) => (
                  <section key={g.title} className="qf-review__group" aria-label={g.title}>
                    <div className="qf-review__head">
                      <h3 className="mono">{g.title}</h3>
                      <button type="button" className="qf-review__edit" onClick={() => setStep(g.to)}>
                        <Pencil size={13} aria-hidden="true" /> Edit <span className="sr-only">{g.title}</span>
                      </button>
                    </div>
                    <dl>
                      {g.rows.map(([k, v]) => (
                        <div key={k}>
                          <dt className="muted">{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
                {status === 'failed' && (
                  <p className="qf__errors" role="alert">
                    The brief could not be sent ({result?.error}). Please try again.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="qf__nav">
            {step > 0 ? (
              <button type="button" className="qf__back" onClick={back}>
                <ArrowLeft size={16} aria-hidden="true" /> Back
              </button>
            ) : (
              <span />
            )}
            <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
              <span className="btn__label">
                {step < STEPS.length - 1
                  ? `Continue to ${STEPS[step + 1].toLowerCase()}`
                  : status === 'sending'
                    ? 'Submitting…'
                    : DEMO_MODE
                      ? 'Submit brief (demo)'
                      : 'Submit project brief'}
              </span>
              <span className="btn__icon" aria-hidden="true">
                <ArrowRight size={16} strokeWidth={1.6} />
              </span>
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {status === 'sending' ? 'Submitting your project brief' : ''}
          </p>
        </form>
      </div>

      <aside className="qf__aside" aria-label="Your configuration">
        <div className="qf-sum">
          <div className="qf-sum__img">
            {sys ? <Img name={sys.hero} sizes="30vw" alt="" key={sys.slug} /> : <Img name="aerial-fields" sizes="30vw" alt="" />}
            <span className="qf-sum__code mono">{sys ? sys.code : 'VG — Brief'}</span>
          </div>
          <p className="mono muted">Your configuration</p>
          <p className="qf-sum__name">{sys ? sys.name : 'Project brief'}</p>
          <dl>
            {summary.map((s) => (
              <div key={s.k} className={s.v ? 'is-set' : ''}>
                <dt className="mono">{s.k}</dt>
                <dd>{s.v || '—'}</dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>
    </div>
  )
}
