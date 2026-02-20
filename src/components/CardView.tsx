import { ReactNode, useState } from 'react'
import CardChip from './CardChip'
import LloydsLogo from './LloydsLogo'

interface CardViewProps {
  cardNumber: string
  cardholderName: string
  expiryDate: string
  type?: 'debit' | 'credit'
  isFrozen?: boolean
  maskNumber?: boolean
  className?: string
  children?: ReactNode
}

export default function CardView({
  cardNumber,
  cardholderName,
  expiryDate,
  type = 'debit',
  isFrozen = false,
  maskNumber = false,
  className = '',
  children,
}: CardViewProps) {
  const displayNumber = maskNumber
    ? `•••• •••• •••• ${cardNumber.slice(-4)}`
    : cardNumber.match(/.{1,4}/g)?.join(' ') || cardNumber
  const nameDisplay = cardholderName.toUpperCase() || 'CARDHOLDER'
  const [visaLogoError, setVisaLogoError] = useState(false)

  return (
    <div
      className={`relative overflow-hidden rounded-[14px] bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white shadow-xl w-full ${className}`}
      style={{ aspectRatio: '1.586/1', width: '100%', maxWidth: '320px', minWidth: '280px', minHeight: '176px' }}
    >
      {/* Верхняя строка: логотип Lloyds, надпись Debit Card и Visa */}
      <div className="absolute left-5 right-5 top-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <LloydsLogo size={34} />
          <span className="text-white/90 text-[13px] font-semibold tracking-wide">
            {type === 'debit' ? 'Debit Card' : 'Credit Card'}
          </span>
        </div>
        {visaLogoError ? (
          <span className="text-white font-bold text-sm tracking-widest opacity-90">VISA</span>
        ) : (
          <img
            src="/visa-logo.png"
            alt="Visa"
            className="h-14 w-auto object-contain"
            draggable={false}
            onError={() => setVisaLogoError(true)}
          />
        )}
      </div>

      {/* Чип — под логотипом, выровнен по левому краю */}
      <div className="absolute left-5 top-[4.25rem]">
        <CardChip />
      </div>

      {/* Нижний блок: номер, держатель и срок */}
      <div className="absolute left-5 right-5 bottom-5 flex flex-col gap-0">
        <p className="font-mono text-base font-bold tracking-[0.2em] mb-4 leading-tight">
          {displayNumber}
        </p>
        <div className="flex justify-between items-end gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[9px] opacity-75 tracking-wider mb-0.5">CARDHOLDER</p>
            <p className="font-semibold text-[11px] uppercase tracking-wider truncate" title={nameDisplay}>
              {nameDisplay}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-[9px] opacity-75 tracking-wider mb-0.5">EXPIRES</p>
            <p className="font-semibold text-xs">{expiryDate}</p>
          </div>
        </div>
      </div>

      {isFrozen && (
        <div className="absolute inset-0 bg-black/50 rounded-[14px] flex items-center justify-center">
          <span className="bg-red-500 px-4 py-2 rounded-full text-sm font-medium">Frozen</span>
        </div>
      )}

      {children}
    </div>
  )
}
