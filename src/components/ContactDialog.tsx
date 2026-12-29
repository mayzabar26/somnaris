import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { content } from '../content'
import { Icon } from './Icons'
import { Modal } from './Modal'

interface ContactDialogProps {
  open: boolean
  onClose: () => void
}

interface FieldErrors {
  name?: string
  email?: string
  message?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function ContactDialog({ open, onClose }: ContactDialogProps) {
  const c = content.contactDialog

  return (
    <Modal open={open} onClose={onClose} labelledBy="contact-dialog-title" closeLabel={c.close} size="md">
      <ContactForm onClose={onClose} />
    </Modal>
  )
}

function ContactForm({ onClose }: { onClose: () => void }) {
  const c = content.contactDialog
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [sent, setSent] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next: FieldErrors = {}
    if (!name.trim()) next.name = c.errors.name
    if (!EMAIL_PATTERN.test(email.trim())) next.email = c.errors.email
    if (message.trim().length < 10) next.message = c.errors.message
    setErrors(next)

    if (next.name) {
      nameRef.current?.focus()
      return
    }
    if (next.email) {
      emailRef.current?.focus()
      return
    }
    if (next.message) {
      messageRef.current?.focus()
      return
    }
    setSent(true)
  }

  if (sent) {
    return (
      <div className="contact-success" role="status">
        <span className="contact-success__icon" aria-hidden="true">
          <Icon name="check" />
        </span>
        <h2 id="contact-dialog-title" className="modal__title">
          {c.successTitle}
        </h2>
        <p className="modal__intro">{c.successBody}</p>
        <ButtonClose label={c.successClose} onClick={onClose} />
      </div>
    )
  }

  return (
    <div className="contact-form">
      <h2 id="contact-dialog-title" className="modal__title">
        {c.title}
      </h2>
      <p className="modal__intro">{c.intro}</p>

      <p className="form-notice">
        <Icon name="info" />
        <span>{c.demoNotice}</span>
      </p>

      <form className="form" noValidate onSubmit={handleSubmit}>
        <div className="form__row">
          <div className="form__field">
            <label htmlFor="contact-name">{c.nameLabel}</label>
            <input
              id="contact-name"
              ref={nameRef}
              type="text"
              name="name"
              autoComplete="name"
              placeholder={c.namePlaceholder}
              value={name}
              aria-required="true"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              onChange={(event) => {
                setName(event.target.value)
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
              }}
            />
            {errors.name && (
              <p className="form__error" id="contact-name-error" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="form__field">
            <label htmlFor="contact-email">{c.emailLabel}</label>
            <input
              id="contact-email"
              ref={emailRef}
              type="email"
              name="email"
              autoComplete="email"
              placeholder={c.emailPlaceholder}
              value={email}
              aria-required="true"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              onChange={(event) => {
                setEmail(event.target.value)
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
              }}
            />
            {errors.email && (
              <p className="form__error" id="contact-email-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="form__field">
          <label htmlFor="contact-age">{c.ageLabel}</label>
          <div className="select-wrap">
            <select id="contact-age" name="age" value={age} onChange={(event) => setAge(event.target.value)}>
              {c.ageOptions.map((option, index) => (
                <option key={option} value={index === 0 ? '' : option}>
                  {option}
                </option>
              ))}
            </select>
            <Icon name="arrowDown" className="select-wrap__icon" />
          </div>
        </div>

        <div className="form__field">
          <label htmlFor="contact-message">{c.messageLabel}</label>
          <textarea
            id="contact-message"
            ref={messageRef}
            name="message"
            rows={4}
            placeholder={c.messagePlaceholder}
            value={message}
            aria-required="true"
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            onChange={(event) => {
              setMessage(event.target.value)
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
            }}
          />
          {errors.message && (
            <p className="form__error" id="contact-message-error" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        <button type="submit" className="btn btn--primary btn--lg form__submit">
          <span>{c.submit}</span>
          <Icon name="arrowRight" className="btn__icon" />
        </button>
      </form>
    </div>
  )
}

function ButtonClose({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className="btn btn--primary btn--lg contact-success__close" onClick={onClick}>
      {label}
    </button>
  )
}
