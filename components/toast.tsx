'use client'

import { useEffect } from 'react'
import { CheckCircle2, AlertCircle, X } from 'lucide-react'

type ToastType = 'success' | 'error'

export function Toast({
  open,
  type,
  title,
  message,
  onClose,
  duration = 6000,
}: {
  open: boolean
  type: ToastType
  title: string
  message: string
  onClose: () => void
  duration?: number
}) {
  useEffect(() => {
    if (!open) return
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [open, duration, onClose])

  if (!open) return null

  const success = type === 'success'

  return (
    <div className="fixed bottom-5 right-5 left-5 z-[120] sm:left-auto sm:max-w-sm" aria-live="assertive">
      <div
        role={success ? 'status' : 'alert'}
        className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-900/10 animate-in fade-in slide-in-from-bottom-4 duration-300"
      >
        <span className={`mt-0.5 flex-shrink-0 ${success ? 'text-brand-600' : 'text-red-600'}`}>
          {success ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
        </span>
        <div className="flex-1">
          <p className="font-semibold text-slate-900">{title}</p>
          <p className="text-sm text-slate-600">{message}</p>
        </div>
        <button
          onClick={onClose}
          aria-label="Dismiss notification"
          className="flex-shrink-0 text-slate-400 transition-colors hover:text-slate-600"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  )
}
