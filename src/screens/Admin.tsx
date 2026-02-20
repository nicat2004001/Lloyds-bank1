import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { addTransaction } from '../libs/storage'
import Button from '../components/Button'
import Input from '../components/Input'
import { Shield } from 'lucide-react'

export default function Admin() {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState<'income' | 'expense'>('income')
  const [success, setSuccess] = useState('')
  const queryClient = useQueryClient()

  const handleAddTransaction = async () => {
    const amountNum = parseFloat(amount)
    if (!amountNum || amountNum <= 0 || !description.trim()) {
      alert('Please fill in all fields')
      return
    }

    try {
      await addTransaction({
        amount: amountNum,
        description: description.trim(),
        type,
      })
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      queryClient.invalidateQueries({ queryKey: ['balance'] })
      queryClient.invalidateQueries({ queryKey: ['accounts'] })
      setAmount('')
      setDescription('')
      setSuccess('Transaction added. Balance and history updated.')
      setTimeout(() => setSuccess(''), 3000)
    } catch (e) {
      alert('Failed to add transaction')
    }
  }

  return (
    <div className="space-y-6 pb-24">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
          <Shield className="text-amber-700" size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin</h1>
          <p className="text-sm text-gray-500">Add transactions and update balance</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-md">
        <h2 className="text-lg font-semibold mb-4">Add transaction</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
            <div className="flex gap-2">
              <button
                onClick={() => setType('income')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                  type === 'income' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Income
              </button>
              <button
                onClick={() => setType('expense')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                  type === 'expense' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Expense
              </button>
            </div>
          </div>

          <Input
            label="Amount"
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
          />

          <Input
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Salary"
          />

          {success && (
            <p className="text-sm text-green-600 bg-green-50 p-3 rounded-lg">{success}</p>
          )}

          <Button onClick={handleAddTransaction} className="w-full">
            Add transaction
          </Button>
        </div>
      </div>
    </div>
  )
}
