import { useQuery } from '@tanstack/react-query'
import { getCards } from '../api/cards'
import { getProfile } from '../libs/storage'
import { Link } from 'react-router-dom'
import CardView from '../components/CardView'
import { CreditCard } from 'lucide-react'

export default function Cards() {
  const { data: cards, isLoading } = useQuery({
    queryKey: ['cards'],
    queryFn: getCards,
  })
  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  })

  const cardholderName = profile?.name || 'User'

  if (isLoading) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Your cards</h1>

      <div className="space-y-4">
        {cards?.map((card) => (
          <Link key={card.id} to={`/cards/${card.id}`} className="block">
            <CardView
              cardNumber={card.cardNumber}
              cardholderName={card.cardholderName || cardholderName}
              expiryDate={card.expiryDate}
              type={card.type}
              isFrozen={card.isFrozen}
              maskNumber
              className="hover:shadow-2xl transition-shadow"
            />
          </Link>
        ))}

        {(!cards || cards.length === 0) && (
          <div className="bg-white rounded-xl p-12 text-center shadow-md">
            <CreditCard className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-500">No cards found</p>
          </div>
        )}
      </div>
    </div>
  )
}
