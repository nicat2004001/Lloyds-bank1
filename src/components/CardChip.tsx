interface CardChipProps {
  className?: string
}

export default function CardChip({ className = '' }: CardChipProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[6px] bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 shadow-inner ${className}`}
      style={{ width: '42px', height: '32px' }}
    >
      {/* Chip circuit lines */}
      <div className="absolute inset-[3px] rounded-[4px] border border-amber-700/30" />
      <div className="absolute left-1/2 top-1 h-2 w-px -translate-x-1/2 bg-amber-800/40" />
      <div className="absolute bottom-1 left-1/2 h-2 w-px -translate-x-1/2 bg-amber-800/40" />
      <div className="absolute left-1 top-1/2 h-px w-2 -translate-y-1/2 bg-amber-800/40" />
      <div className="absolute right-1 top-1/2 h-px w-2 -translate-y-1/2 bg-amber-800/40" />
      <div className="absolute left-2 top-2 h-1 w-1 rounded-sm bg-amber-800/50" />
      <div className="absolute right-2 bottom-2 h-1 w-1 rounded-sm bg-amber-800/50" />
    </div>
  )
}
