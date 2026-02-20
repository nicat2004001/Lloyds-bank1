import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useNavigate } from 'react-router-dom'
import { getCardById, freezeCard, unfreezeCard } from '../api/cards'
import { getProfile } from '../libs/storage'
import Button from '../components/Button'
import CardView from '../components/CardView'
import { Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { useState } from 'react'

const CARD_PIN = '3375'

export default function CardDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [showCVV, setShowCVV] = useState(false)
  const [showPin, setShowPin] = useState(false)

  const { data: card, isLoading } = useQuery({
    queryKey: ['card', id],
    queryFn: () => getCardById(id!),
    enabled: !!id,
  })
  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  })

  const freezeMutation = useMutation({
    mutationFn: () => (card?.isFrozen ? unfreezeCard(id!) : freezeCard(id!)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cards'] })
      queryClient.invalidateQueries({ queryKey: ['card', id] })
    },
  })

  const cardholderName = profile?.name || card?.cardholderName || 'User'

  if (isLoading) {
    return <div className="text-center py-12">Loading...</div>
  }

  if (!card) {
    return <div className="text-center py-12">Card not found</div>
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/cards')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft size={20} />
        <span>Back to cards</span>
      </button>

      <div className="flex justify-center">
        <CardView
          cardNumber={card.cardNumber}
          cardholderName={cardholderName}
          expiryDate={card.expiryDate}
          type={card.type}
          isFrozen={card.isFrozen}
          maskNumber={false}
        />
      </div>

      <div className="bg-white rounded-xl p-6 shadow-md space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
          <div className="flex items-center gap-2">
            <input
              type={showCVV ? 'text' : 'password'}
              value={card.cvv}
              readOnly
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 font-mono"
            />
            <button
              onClick={() => setShowCVV(!showCVV)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {showCVV ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">PIN</label>
          <div className="flex items-center gap-2">
            <input
              type={showPin ? 'text' : 'password'}
              value={CARD_PIN}
              readOnly
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 font-mono"
            />
            <button
              onClick={() => setShowPin(!showPin)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {showPin ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <Button
          onClick={() => freezeMutation.mutate()}
          variant={card.isFrozen ? 'secondary' : 'danger'}
          className="w-full"
          isLoading={freezeMutation.isPending}
        >
          {card.isFrozen ? 'Unfreeze card' : 'Freeze card'}
        </Button>
      </div>
    </div>
  )
}
