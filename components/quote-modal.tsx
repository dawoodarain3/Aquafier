'use client'

import { useEffect } from 'react'
import { MessageCircle, Mail, FileText, X, ChevronRight } from 'lucide-react'
import { whatsappLink, EMAIL } from '@/lib/site'

export function QuoteModal({
  open,
  productName,
  onClose,
  onChooseForm,
}: {
  open: boolean
  productName: string | null
  onClose: () => void
  onChooseForm: () => void
}) {
  // Lock background scroll while the modal is open
  useEffect(() => {
    if (!open) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [open])

  // Close on Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const label = productName ? productName : 'your water treatment needs'
  const waMessage = productName
    ? `Hi Aquafier, I would like a quote for the ${productName}. Please share details.`
    : 'Hi Aquafier, I would like a quote. Please share details.'
  const mailSubject = productName ? `Quote request: ${productName}` : 'Quote request'
  const mailBody = `Hi Aquafier,\r\n\r\nI would like a quote for ${label}.\r\n\r\nThank you.`
  // Gmail compose opens reliably in the browser with subject + body pre-filled.
  const emailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="brand-gradient relative px-6 py-6 text-white">
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 text-white/80 transition-colors hover:text-white"
          >
            <X size={20} />
          </button>
          <h2 id="quote-title" className="text-xl font-bold">Request a Quote</h2>
          <p className="mt-1 text-sm text-brand-50">
            {productName ? <>For <span className="font-semibold">{productName}</span></> : 'Tell us what you need'}
          </p>
        </div>

        {/* Options */}
        <div className="p-5">
          <p className="mb-4 text-sm text-slate-500">Choose how you would like to reach us:</p>
          <div className="space-y-3">
            <a
              href={whatsappLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="group flex items-center gap-4 rounded-xl border border-slate-200 p-4 transition-all hover:border-brand-300 hover:bg-brand-50"
            >
              <span className="brand-gradient flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg text-white">
                <MessageCircle size={22} />
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-slate-900">WhatsApp</span>
                <span className="block text-sm text-slate-500">Fastest response</span>
              </span>
              <ChevronRight size={18} className="text-slate-400 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={emailCompose}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="group flex items-center gap-4 rounded-xl border border-slate-200 p-4 transition-all hover:border-brand-300 hover:bg-brand-50"
            >
              <span className="brand-gradient flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg text-white">
                <Mail size={22} />
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-slate-900">Email</span>
                <span className="block text-sm text-slate-500">{EMAIL}</span>
              </span>
              <ChevronRight size={18} className="text-slate-400 transition-transform group-hover:translate-x-1" />
            </a>

            <button
              onClick={onChooseForm}
              className="group flex w-full items-center gap-4 rounded-xl border border-slate-200 p-4 text-left transition-all hover:border-brand-300 hover:bg-brand-50"
            >
              <span className="brand-gradient flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg text-white">
                <FileText size={22} />
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-slate-900">Contact Form</span>
                <span className="block text-sm text-slate-500">Send us the details here</span>
              </span>
              <ChevronRight size={18} className="text-slate-400 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
