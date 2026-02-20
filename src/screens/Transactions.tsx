import { useQuery } from '@tanstack/react-query'
import { getTransactions, getBalance, type Transaction } from '../libs/storage'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { format } from 'date-fns'

export default function Transactions() {
  const { data: transactions = [] } = useQuery({
    queryKey: ['transactions'],
    queryFn: getTransactions,
  })

  const { data: balance = 2000 } = useQuery({
    queryKey: ['balance'],
    queryFn: getBalance,
  })

  return (
    <div className="space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
        <p className="text-sm text-gray-500 mt-1">
          Balance: £{balance.toLocaleString('en-GB', { minimumFractionDigits: 2 })}
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Transaction history</h2>
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="bg-white rounded-xl p-4 shadow-md flex justify-between items-center"
            >
              <div className="flex items-center gap-3 flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
                  }`}
                >
                  {transaction.type === 'income' ? (
                    <ArrowDown className="text-green-600" size={20} />
                  ) : (
                    <ArrowUp className="text-red-600" size={20} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{transaction.description}</p>
                  <p className="text-sm text-gray-500">
                    {format(new Date(transaction.date), 'dd MMM yyyy, HH:mm')}
                  </p>
                </div>
              </div>
              <p
                className={`text-lg font-bold ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {transaction.type === 'income' ? '+' : '-'}£
                {transaction.amount.toLocaleString('en-GB', { minimumFractionDigits: 2 })}
              </p>
            </div>
          ))}
          {transactions.length === 0 && (
            <p className="text-center text-gray-500 py-8">No transactions</p>
          )}
        </div>
      </div>
    </div>
  )
}
