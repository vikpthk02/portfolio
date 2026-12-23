import { useCallback, useState, type ChangeEvent, type FormEvent } from 'react'
import { Copy, Download, Mail, Send } from 'lucide-react'
import { profile } from '../../data/profile'
import { assetUrl } from '../../lib/assets'
import { CONTACT_LIMITS, validateContact, type ContactErrors, type ContactValues } from '../../lib/validation'
import SectionHeading from '../ui/SectionHeading'
import Toast, { type ToastMessage } from '../ui/Toast'
import { GithubIcon, LinkedinIcon } from '../ui/Icons'

const RAW_ENDPOINT: string | undefined = import.meta.env.VITE_CONTACT_ENDPOINT
const ENDPOINT = RAW_ENDPOINT?.trim().startsWith('https://') ? RAW_ENDPOINT.trim() : ''

const EMPTY: ContactValues = { name: '', email: '', message: '' }

const INPUT_CLASS =
  'w-full rounded-lg border border-white/10 bg-void/70 px-3 py-2.5 font-mono text-sm text-ink placeholder:text-muted/60 focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/30 aria-[invalid=true]:border-red-400'

export default function Contact() {
  const [values, setValues] = useState<ContactValues>(EMPTY)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [sending, setSending] = useState(false)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  const dismissToast = useCallback(() => setToast(null), [])
  const notify = (tone: ToastMessage['tone'], text: string) => setToast({ id: Date.now(), tone, text })

  const update = (field: keyof ContactValues) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      notify('success', 'Email copied to clipboard.')
    } catch {
      notify('error', 'Could not copy. Email: ' + profile.email)
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    if (!ENDPOINT) {
      const subject = encodeURIComponent(`Portfolio contact from ${values.name.trim()}`)
      const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      notify('info', 'Opening your email app…')
      return
    }

    setSending(true)
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setValues(EMPTY)
      setErrors({})
      notify('success', 'Thanks! Your message has been sent.')
    } catch {
      notify('error', 'Something went wrong. Please try again or email me directly.')
    } finally {
      setSending(false)
    }
  }

  const fieldError = (field: keyof ContactValues) => errors[field]

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
      <SectionHeading id="contact-title" index="08" label="contact" title="Let's build something" />

      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="glass gradient-border overflow-hidden rounded-3xl">
          <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
            <span aria-hidden="true" className="h-3 w-3 rounded-full bg-red-400/80" />
            <span aria-hidden="true" className="h-3 w-3 rounded-full bg-yellow-400/80" />
            <span aria-hidden="true" className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <span className="ml-3 font-mono text-xs text-muted">contact.sh</span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5 p-6 sm:p-8" aria-label="Contact form">
            <p className="font-mono text-sm text-neon">
              <span className="text-muted">$</span> send-message --to {profile.email}
            </p>

            <div>
              <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs text-muted">
                name
              </label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                maxLength={CONTACT_LIMITS.name}
                value={values.name}
                onChange={update('name')}
                aria-invalid={Boolean(fieldError('name'))}
                aria-describedby={fieldError('name') ? 'contact-name-error' : undefined}
                className={INPUT_CLASS}
                placeholder="Your name"
              />
              {fieldError('name') && (
                <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
                  {fieldError('name')}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-1.5 block font-mono text-xs text-muted">
                email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={CONTACT_LIMITS.email}
                value={values.email}
                onChange={update('email')}
                aria-invalid={Boolean(fieldError('email'))}
                aria-describedby={fieldError('email') ? 'contact-email-error' : undefined}
                className={INPUT_CLASS}
                placeholder="you@example.com"
              />
              {fieldError('email') && (
                <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
                  {fieldError('email')}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block font-mono text-xs text-muted">
                message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={CONTACT_LIMITS.message}
                value={values.message}
                onChange={update('message')}
                aria-invalid={Boolean(fieldError('message'))}
                aria-describedby={`contact-message-count${fieldError('message') ? ' contact-message-error' : ''}`}
                className={`${INPUT_CLASS} resize-y`}
                placeholder="What would you like to talk about?"
              />
              <div className="mt-1.5 flex justify-between gap-4 text-xs">
                <span className="text-red-400">{fieldError('message') ?? ''}</span>
                <span id="contact-message-count" className="font-mono text-muted">
                  {values.message.length}/{CONTACT_LIMITS.message}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-neon to-violet px-6 py-3 font-semibold text-void shadow-[0_0_30px_rgb(34_211_238/0.3)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
            >
              <Send size={18} aria-hidden="true" />
              {sending ? 'Sending…' : ENDPOINT ? 'Send message' : 'Open email draft'}
            </button>
          </form>
        </div>

        <aside aria-label="Other ways to reach me" className="space-y-4">
          <div className="glass rounded-2xl p-5">
            <p className="font-mono text-xs tracking-wider text-muted uppercase">Email</p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <a href={`mailto:${profile.email}`} className="inline-flex min-w-0 items-center gap-2 break-all text-ink hover:text-neon">
                <Mail size={16} aria-hidden="true" className="shrink-0" />
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="glass shrink-0 rounded-full p-2 text-ink hover:text-neon"
              >
                <Copy size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass flex items-center gap-3 rounded-2xl p-5 text-ink transition hover:text-neon"
          >
            <GithubIcon className="h-5 w-5" />
            GitHub
            <span className="sr-only">(opens in a new tab)</span>
          </a>

          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass flex items-center gap-3 rounded-2xl p-5 text-ink transition hover:text-neon"
          >
            <LinkedinIcon className="h-5 w-5" />
            LinkedIn
            <span className="sr-only">(opens in a new tab)</span>
          </a>

          <a
            href={assetUrl(profile.resume)}
            download
            className="glass flex items-center gap-3 rounded-2xl p-5 text-ink transition hover:text-neon"
          >
            <Download size={18} aria-hidden="true" />
            Download Resume (PDF)
          </a>
        </aside>
      </div>

      <Toast toast={toast} onDismiss={dismissToast} />
    </section>
  )
}
