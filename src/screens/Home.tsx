import { useQuery } from '@tanstack/react-query'
import { getAccounts } from '../api/accounts'
import { getBalance, getProfile } from '../libs/storage'
import { getCards } from '../api/cards'
import { Link } from 'react-router-dom'
import { ArrowRight, Plus } from 'lucide-react'
import Button from '../components/Button'
import CardView from '../components/CardView'

export default function Home() {
  const { data: accounts, isLoading } = useQuery({
    queryKey: ['accounts'],
    queryFn: getAccounts,
  })

  const { data: balance = 2000 } = useQuery({
    queryKey: ['balance'],
    queryFn: getBalance,
  })

  const { data: cards } = useQuery({
    queryKey: ['cards'],
    queryFn: getCards,
  })
  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  })

  const mainAccount = accounts?.[0]
  const otherAccounts = accounts?.slice(1) || []
  const mainCard = cards?.[0]
  const cardholderName = profile?.name || 'User'

  if (isLoading) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-lloyds-green to-lloyds-green-light rounded-2xl p-6 text-white shadow-lg">
        <div className="mt-4">
          <p className="text-xl font-semibold opacity-95 mb-6">Current Account</p>
          <div>
            <p className="text-sm opacity-90 mb-2">Available balance</p>
            <h1 className="text-5xl font-bold">
              £{balance.toLocaleString('en-GB', { minimumFractionDigits: 2 })}
            </h1>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Link to="/transactions">
          <div className="bg-white rounded-xl p-4 shadow-md active:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-3">
              <ArrowRight className="text-purple-600" size={24} />
            </div>
            <p className="font-semibold text-gray-900">Transactions</p>
          </div>
        </Link>

        <Link to="/payees">
          <div className="bg-white rounded-xl p-4 shadow-md active:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
              <Plus className="text-green-600" size={24} />
            </div>
            <p className="font-semibold text-gray-900">Payees</p>
          </div>
        </Link>
      </div>

      {otherAccounts.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Accounts</h2>
          <div className="space-y-3">
            {otherAccounts.map((account) => (
              <div
                key={account.id}
                className="bg-white rounded-xl p-4 shadow-md flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold text-gray-900">{account.name}</p>
                  <p className="text-sm text-gray-500">{account.accountNumber}</p>
                </div>
                <p className="text-lg font-bold text-gray-900">
                  £{account.balance.toLocaleString('en-GB', { minimumFractionDigits: 2 })}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {mainCard && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Card</h2>
            <Link to="/cards">
              <Button variant="secondary" className="text-sm">
                All cards
              </Button>
            </Link>
          </div>
          <Link to={`/cards/${mainCard.id}`} className="block">
            <CardView
              cardNumber={mainCard.cardNumber}
              cardholderName={mainCard.cardholderName || cardholderName}
              expiryDate={mainCard.expiryDate}
              type={mainCard.type}
              isFrozen={mainCard.isFrozen}
              maskNumber
              className="hover:shadow-2xl transition-shadow"
            />
          </Link>
        </div>
      )}
    </div>
  )
}
