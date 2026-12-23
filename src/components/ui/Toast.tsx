import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'

export interface ToastMessage {
  id: number
  tone: 'success' | 'error' | 'info'
  text: string
}

interface ToastProps {
  toast: ToastMessage | null
  onDismiss: () => void
}

const TONE_CLASSES: Record<ToastMessage['tone'], string> = {
  success: 'border-emerald-400/60 text-emerald-300',
  error: 'border-red-400/60 text-red-400',
  info: 'border-neon/60 text-neon',
}

export default function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(onDismiss, 4500)
    return () => window.clearTimeout(id)
  }, [toast, onDismiss])

  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className={`pointer-events-auto glass rounded-xl border px-4 py-3 text-sm shadow-[0_0_30px_rgb(34_211_238/0.15)] ${TONE_CLASSES[toast.tone]}`}
          >
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
