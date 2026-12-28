import { useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { uploadImageFile } from '../lib/github'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-stone/40 bg-white p-5 shadow-sm ${className}`}>{children}</div>
  )
}

export function PageHeader({
  title,
  subtitle,
  action,
  stats,
}: {
  title: string
  subtitle?: string
  action?: ReactNode
  stats?: ReactNode
}) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold text-espresso">{title}</h1>
        {subtitle && <p className="mt-1 max-w-2xl text-sm text-walnut">{subtitle}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {stats}
        {action}
      </div>
    </div>
  )
}

export function StatPill({ tone, count, label }: { tone: 'amber' | 'green' | 'red' | 'gray'; count: number; label: string }) {
  const toneText = {
    amber: 'text-amber-700',
    green: 'text-emerald-700',
    red: 'text-rose-700',
    gray: 'text-espresso',
  }
  return (
    <div className="flex items-center gap-1.5 rounded-xl border border-stone/40 bg-white px-4 py-2 text-[13px] font-semibold text-walnut shadow-sm">
      <b className={`text-[15px] ${toneText[tone]}`}>{count}</b> {label}
    </div>
  )
}

export function FilterPills<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { key: T; label: string }[]
  value: T
  onChange: (key: T) => void
}) {
  return (
    <div className="mb-5 flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.key}
          onClick={() => onChange(o.key)}
          className={`rounded-full border px-4 py-1.5 text-[13.5px] font-semibold transition-colors ${
            value === o.key
              ? 'border-espresso bg-espresso text-ivory'
              : 'border-stone/50 bg-white text-walnut hover:border-espresso hover:text-espresso'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

type ButtonVariant = 'primary' | 'outline' | 'accept' | 'reject'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-espresso text-ivory hover:bg-black',
  outline: 'border border-stone text-espresso hover:bg-beige',
  accept: 'bg-emerald-700 text-white hover:bg-emerald-800',
  reject: 'bg-rose-700 text-white hover:bg-rose-800',
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${className}`}
      {...props}
    />
  )
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="font-medium text-espresso">
        {label} {hint && <span className="font-normal text-walnut/70">— {hint}</span>}
      </span>
      {children}
    </label>
  )
}

export const inputClass =
  'rounded-lg border border-stone/60 bg-ivory px-3 py-2 text-sm text-espresso outline-none focus:border-walnut'

export function StatusMessage({ kind, children }: { kind: 'ok' | 'err' | 'pending'; children: ReactNode }) {
  const classes =
    kind === 'ok'
      ? 'text-emerald-700'
      : kind === 'err'
        ? 'text-rose-700'
        : 'text-walnut'
  return <p className={`text-sm ${classes}`}>{children}</p>
}

export function ImageField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string
  hint?: string
  value: string
  onChange: (path: string) => void
}) {
  const fileInput = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  const MAX_BYTES = 5 * 1024 * 1024

  async function handleFile(file: File | undefined) {
    if (!file) return
    setError(null)
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Format non accepté — utilisez JPEG, PNG, WebP ou GIF.')
      if (fileInput.current) fileInput.current.value = ''
      return
    }
    if (file.size > MAX_BYTES) {
      setError('Image trop lourde (5 Mo max) — compressez-la avant de l\u2019envoyer.')
      if (fileInput.current) fileInput.current.value = ''
      return
    }
    setUploading(true)
    try {
      const path = await uploadImageFile(file)
      onChange(path)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Échec de l'envoi")
    } finally {
      setUploading(false)
      if (fileInput.current) fileInput.current.value = ''
    }
  }

  return (
    <Field label={label} hint={hint}>
      <div className="flex items-center gap-3">
        {value && (
          <img
            src={/^(https?:)?\/\//.test(value) || value.startsWith('/') ? value : '/' + value}
            alt=""
            className="h-12 w-12 shrink-0 rounded-md border border-stone/40 object-cover"
            onError={(e) => {
              ;(e.target as HTMLImageElement).style.visibility = 'hidden'
            }}
          />
        )}
        <input className={inputClass + ' flex-1'} placeholder="URL ou chemin de l'image" value={value} onChange={(e) => onChange(e.target.value)} />
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <Button type="button" variant="outline" disabled={uploading} onClick={() => fileInput.current?.click()}>
          {uploading ? 'Envoi…' : 'Choisir une image'}
        </Button>
      </div>
      {error && <StatusMessage kind="err">{error}</StatusMessage>}
    </Field>
  )
}

export function Pill({ tone, children }: { tone: 'amber' | 'green' | 'red' | 'gray'; children: ReactNode }) {
  const tones = {
    amber: 'bg-amber-100 text-amber-800',
    green: 'bg-emerald-100 text-emerald-800',
    red: 'bg-rose-100 text-rose-800',
    gray: 'bg-stone/30 text-espresso/70',
  }
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>
}
