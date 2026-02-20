import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getPayees, createPayee, deletePayee } from '../api/payees'
import { payeeSchema, type PayeeFormData } from '../schema/payee'
import Input from '../components/Input'
import Button from '../components/Button'
import { useState } from 'react'
import { Trash2 } from 'lucide-react'

export default function Payees() {
  const [showForm, setShowForm] = useState(false)
  const queryClient = useQueryClient()

  const { data: payees } = useQuery({
    queryKey: ['payees'],
    queryFn: getPayees,
  })

  const createMutation = useMutation({
    mutationFn: createPayee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payees'] })
      setShowForm(false)
      reset()
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deletePayee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payees'] })
    },
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PayeeFormData>({
    resolver: zodResolver(payeeSchema),
  })

  const onSubmit = (data: PayeeFormData) => {
    createMutation.mutate(data)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this payee?')) {
      deleteMutation.mutate(id)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Payees</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Add Payee'}
        </Button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-lg font-semibold mb-4">Add New Payee</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Payee Name"
              {...register('name')}
              error={errors.name?.message}
            />

            <Input
              label="Account Number"
              {...register('accountNumber')}
              error={errors.accountNumber?.message}
              placeholder="8 digits"
            />

            <Input
              label="Sort Code"
              {...register('sortCode')}
              error={errors.sortCode?.message}
              placeholder="6 digits"
            />

            <Button type="submit" className="w-full" isLoading={isSubmitting}>
              Add Payee
            </Button>
          </form>
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Payees</h2>
        <div className="space-y-3">
          {payees?.map((payee) => (
            <div
              key={payee.id}
              className="bg-white rounded-xl p-4 shadow-md flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-gray-900">{payee.name}</p>
                <p className="text-sm text-gray-500">
                  Account: {payee.accountNumber} | Sort Code: {payee.sortCode}
                </p>
              </div>
              <button
                onClick={() => handleDelete(payee.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                aria-label="Delete payee"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
          {(!payees || payees.length === 0) && (
            <p className="text-center text-gray-500 py-8">No payees yet. Add one to get started.</p>
          )}
        </div>
      </div>
    </div>
  )
}
