import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../libs/auth'

const USER_PIN = '4598'
const ADMIN_PIN = '6769'

export default function Password() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [digits, setDigits] = useState(['', '', '', ''])
  const [error, setError] = useState('')
  const inputRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)]

  useEffect(() => {
    inputRefs[0].current?.focus()
  }, [])

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return

    const newDigits = [...digits]
    newDigits[index] = value.slice(-1)
    setDigits(newDigits)
    setError('')

    if (value && index < 3) {
      inputRefs[index + 1].current?.focus()
    }

    if (newDigits.every(d => d !== '')) {
      const pin = newDigits.join('')
      if (pin === USER_PIN) {
        login('user@lloyds.com', 'password', pin)
        navigate('/')
      } else if (pin === ADMIN_PIN) {
        login('admin@lloyds.com', 'password', pin)
        navigate('/admin')
      } else {
        setError('Incorrect password')
        setDigits(['', '', '', ''])
        inputRefs[0].current?.focus()
      }
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs[index - 1].current?.focus()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <img
            src="/lloyds-logo.png"
            alt="Lloyds Bank"
            className="w-20 h-20 mx-auto mb-5 rounded-xl object-contain"
            width={80}
            height={80}
            draggable={false}
          />
          <h1 className="text-3xl font-bold text-gray-900">Lloyds Bank</h1>
          <p className="text-gray-600 mt-2">Enter your 4-digit PIN</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-center">
              {error}
            </div>
          )}

          <div className="flex justify-center gap-3 mb-6">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={inputRefs[index]}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-16 h-16 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:outline-none focus:border-lloyds-green focus:ring-2 focus:ring-lloyds-green/20"
              />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                onClick={() => {
                  const emptyIndex = digits.findIndex(d => d === '')
                  if (emptyIndex !== -1) {
                    handleChange(emptyIndex, num.toString())
                  }
                }}
                className="h-14 text-xl font-semibold bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => {
                const emptyIndex = digits.findIndex(d => d === '')
                if (emptyIndex !== -1) {
                  handleChange(emptyIndex, '0')
                }
              }}
              className="h-14 text-xl font-semibold bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              0
            </button>
            <button
              onClick={() => {
                let lastFilledIndex = -1
                for (let i = digits.length - 1; i >= 0; i--) {
                  if (digits[i] !== '') {
                    lastFilledIndex = i
                    break
                  }
                }
                if (lastFilledIndex !== -1) {
                  const newDigits = [...digits]
                  newDigits[lastFilledIndex] = ''
                  setDigits(newDigits)
                  inputRefs[lastFilledIndex].current?.focus()
                }
              }}
              className="h-14 text-xl font-semibold bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              ⌫
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
