import type { ReactNode } from 'react'

interface Base {
  id: string
  label: string
  error?: string
  hint?: ReactNode
  required?: boolean
  className?: string
}

const describedBy = (id: string, error?: string, hint?: ReactNode) =>
  [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined

function Shell({ id, label, error, hint, required, className = '', children }: Base & { children: ReactNode }) {
  return (
    <div className={`field ${error ? 'has-error' : ''} ${className}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {required ? (
          <span className="field__req" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="field__opt">Optional</span>
        )}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}

interface InputProps extends Base {
  value: string
  onChange: (v: string) => void
  type?: string
  autoComplete?: string
  inputMode?: 'text' | 'email' | 'tel' | 'numeric' | 'decimal'
  placeholder?: string
}

export function TextField({ value, onChange, type = 'text', autoComplete, inputMode, placeholder, ...base }: InputProps) {
  return (
    <Shell {...base}>
      <input
        id={base.id}
        name={base.id}
        className="field__control"
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        required={base.required}
        aria-required={base.required || undefined}
        aria-invalid={base.error ? true : undefined}
        aria-describedby={describedBy(base.id, base.error, base.hint)}
      />
    </Shell>
  )
}

export function TextArea({ value, onChange, placeholder, ...base }: Omit<InputProps, 'type'>) {
  return (
    <Shell {...base}>
      <textarea
        id={base.id}
        name={base.id}
        className="field__control field__control--area"
        value={value}
        rows={5}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={base.required}
        aria-required={base.required || undefined}
        aria-invalid={base.error ? true : undefined}
        aria-describedby={describedBy(base.id, base.error, base.hint)}
      />
    </Shell>
  )
}

interface SelectProps extends Base {
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
  placeholder?: string
}

export function SelectField({ value, onChange, options, placeholder = 'Select…', ...base }: SelectProps) {
  return (
    <Shell {...base}>
      <div className="field__select">
        <select
          id={base.id}
          name={base.id}
          className="field__control"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={base.required}
          aria-required={base.required || undefined}
          aria-invalid={base.error ? true : undefined}
          aria-describedby={describedBy(base.id, base.error, base.hint)}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </Shell>
  )
}

interface ChoiceProps {
  name: string
  legend: string
  type: 'radio' | 'checkbox'
  options: { value: string; label: string; detail?: string; code?: string }[]
  value: string | string[]
  onChange: (v: string) => void
  error?: string
  required?: boolean
  columns?: number
  hint?: ReactNode
}

/** Large selectable cards built on native radio / checkbox inputs. */
export function ChoiceGroup({ name, legend, type, options, value, onChange, error, required, columns = 2, hint }: ChoiceProps) {
  const isOn = (v: string) => (Array.isArray(value) ? value.includes(v) : value === v)
  return (
    <fieldset
      className={`choice ${error ? 'has-error' : ''}`}
      aria-invalid={error ? true : undefined}
      aria-describedby={[hint ? `${name}-hint` : '', error ? `${name}-error` : ''].filter(Boolean).join(' ') || undefined}
    >
      <legend className="field__label">
        {legend}
        {required ? (
          <>
            <span className="field__req" aria-hidden="true">
              *
            </span>
            {/* aria-required is not valid on a fieldset, so state it in the group name instead. */}
            <span className="sr-only"> (required)</span>
          </>
        ) : (
          <span className="field__opt">Optional</span>
        )}
      </legend>
      {hint && (
        <p id={`${name}-hint`} className="field__hint">
          {hint}
        </p>
      )}
      <div className="choice__grid" style={{ ['--cols' as string]: columns }}>
        {options.map((o) => (
          <label key={o.value} className={`choice__card ${isOn(o.value) ? 'is-on' : ''}`}>
            <input
              type={type}
              name={name}
              value={o.value}
              checked={isOn(o.value)}
              onChange={() => onChange(o.value)}
              className="choice__input"
            />
            <span className="choice__mark" aria-hidden="true" />
            <span className="choice__text">
              {o.code && <span className="mono choice__code">{o.code}</span>}
              <span className="choice__label">{o.label}</span>
              {o.detail && <span className="choice__detail">{o.detail}</span>}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${name}-error`} className="field__error">
          {error}
        </p>
      )}
    </fieldset>
  )
}
