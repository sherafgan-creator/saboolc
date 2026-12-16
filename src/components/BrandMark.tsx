import { GraduationCap } from 'lucide-react'

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand-mark ${compact ? 'brand-mark--compact' : ''}`} aria-label="M.H. Saboo Siddik College placeholder logo">
      <GraduationCap size={compact ? 22 : 30} strokeWidth={1.7} />
      {!compact && <span>MHSS</span>}
    </div>
  )
}