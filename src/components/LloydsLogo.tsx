interface LloydsLogoProps {
  className?: string
  size?: number
  variant?: 'green' | 'white'
}

export default function LloydsLogo({ className = '', size = 40 }: LloydsLogoProps) {
  return (
    <img
      src="/lloyds-logo.png"
      alt="Lloyds Bank"
      className={`shrink-0 rounded-xl object-contain ${className}`}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      draggable={false}
    />
  )
}
