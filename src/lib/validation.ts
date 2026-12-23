export interface ContactValues {
  name: string
  email: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  message: 2000,
} as const

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'Please enter your name.'
  else if (name.length > CONTACT_LIMITS.name) errors.name = `Name must be ${CONTACT_LIMITS.name} characters or fewer.`

  if (!email) errors.email = 'Please enter your email.'
  else if (email.length > CONTACT_LIMITS.email || !EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.'

  if (!message) errors.message = 'Please write a message.'
  else if (message.length > CONTACT_LIMITS.message) errors.message = `Message must be ${CONTACT_LIMITS.message} characters or fewer.`

  return errors
}
