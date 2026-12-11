import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { ButtonLink } from '../components/Button'
import { SelectField, TextArea, TextField } from '../components/form/Field'
import { Lines } from '../components/Lines'
import { DEMO_MODE, EMAIL_RE, submitInquiry } from '../lib/inquiry'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../lib/pageMeta'
import '../components/quote.css'
import { PAGE_META } from '../data/meta'

const TOPICS = ['General question', 'Greenhouse systems', 'Technology', 'Engineering process', 'Other']

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  usePageMeta({ ...PAGE_META['/contact'], tone: 'over-light' })
  useReveal(ref)

  const [f, setF] = useState({ name: '', email: '', topic: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [refNo, setRefNo] = useState('')

  const set = (k: keyof typeof f, v: string) => {
    setF((c) => ({ ...c, [k]: v }))
    if (errors[k]) setErrors((c) => ({ ...c, [k]: '' }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (f.name.trim().length < 2) errs.name = 'Enter your name.'
    if (!EMAIL_RE.test(f.email.trim())) errs.email = 'Enter a valid email address.'
    if (!f.topic) errs.topic = 'Choose a topic.'
    if (f.message.trim().length < 10) errs.message = 'Write a message of at least 10 characters.'
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    setState('sending')
    const res = await submitInquiry({ kind: 'general', submittedAt: new Date().toISOString(), fields: f })
    setRefNo(res.reference)
    setState('done')
    requestAnimationFrame(() => doneRef.current?.focus())
  }

  return (
    <div ref={ref} className="theme-light">
      <section className="contact" aria-labelledby="page-title">
        <div className="wrap contact__grid">
          <div className="contact__intro">
            <p className="eyebrow">Contact</p>
            <Lines as="h1" id="page-title" className="h1" lines={['Let’s talk about', <span key="l1" className="light-weight">what you want to grow.</span>]} />
            <div className="contact__routes" data-stagger>
              <div className="contact__route">
                <p className="mono accent">Route 01</p>
                <h2 className="h4">Planning a project?</h2>
                <p className="muted">The project configurator captures type, scale, timeline and budget in four steps.</p>
                <ButtonLink to="/quote">Start a Project</ButtonLink>
              </div>
              <div className="contact__route">
                <p className="mono accent">Route 02</p>
                <h2 className="h4">Anything else</h2>
                <p className="muted">Questions about systems, technology or the process — use the form.</p>
              </div>
            </div>
            <p className="disclaimer contact__note">
              <span>
                VITRAGROW is a fictional portfolio concept: there is no office address, phone number or company email. See the{' '}
                <Link to="/privacy">privacy explanation</Link>.
              </span>
            </p>
          </div>

          <div className="contact__form">
            {state === 'done' ? (
              <div className="qf-done" role="status">
                <span className="qf-done__check" aria-hidden="true">
                  <Check size={28} strokeWidth={1.6} />
                </span>
                <h2 ref={doneRef} tabIndex={-1} className="h3">
                  Message {DEMO_MODE ? 'composed' : 'sent'}, {f.name.split(' ')[0]}.
                </h2>
                <p className="muted">
                  {DEMO_MODE
                    ? 'Demo mode: your message was not transmitted or stored anywhere.'
                    : 'We will reply by email.'}{' '}
                  Reference <span className="mono">{refNo}</span>.
                </p>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => {
                    setF({ name: '', email: '', topic: '', message: '' })
                    setState('idle')
                  }}
                >
                  <span className="btn__label">Write another message</span>
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate aria-labelledby="contact-form-title" className="qf__fields">
                <div className="contact__form-head">
                  <h2 id="contact-form-title" className="h3">
                    General inquiry
                  </h2>
                  {DEMO_MODE && (
                    <p className="qf__demo">
                      <span className="tag">Demo mode</span> Messages are simulated — nothing is sent or stored.
                    </p>
                  )}
                </div>
                <TextField id="name" label="Name" required value={f.name} onChange={(v) => set('name', v)} autoComplete="name" error={errors.name} />
                <TextField
                  id="email"
                  label="Email"
                  type="email"
                  inputMode="email"
                  required
                  value={f.email}
                  onChange={(v) => set('email', v)}
                  autoComplete="email"
                  error={errors.email}
                />
                <SelectField
                  id="topic"
                  label="Topic"
                  required
                  value={f.topic}
                  onChange={(v) => set('topic', v)}
                  options={TOPICS.map((t) => ({ value: t, label: t }))}
                  error={errors.topic}
                />
                <TextArea id="message" label="Message" required value={f.message} onChange={(v) => set('message', v)} error={errors.message} />
                <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
                  <span className="btn__label">{state === 'sending' ? 'Sending…' : DEMO_MODE ? 'Send message (demo)' : 'Send message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
