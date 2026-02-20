import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createPayment, getPayments } from '../api/payments'
import { getPayees } from '../api/payees'
import { paymentSchema, type PaymentFormData } from '../schema/payment'
import Input from '../components/Input'
import Button from '../components/Button'
import { useState } from 'react'
import { format } from 'date-fns'

export default function Payments() {
  const [showForm, setShowForm] = useState(false)
  const queryClient = useQueryClient()

  const { data: payees } = useQuery({
    queryKey: ['payees'],
    queryFn: getPayees,
  })

  const { data: payments } = useQuery({
    queryKey: ['payments'],
    queryFn: getPayments,
  })

  const paymentMutation = useMutation({
    mutationFn: createPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments'] })
      queryClient.invalidateQueries({ queryKey: ['accounts'] })
      setShowForm(false)
      reset()
    },
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
  })

  const onSubmit = (data: PaymentFormData) => {
    paymentMutation.mutate(data)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'New Payment'}
        </Button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-lg font-semibold mb-4">Make a Payment</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Payee
              </label>
              <select
                {...register('payeeId')}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lloyds-green ${
                  errors.payeeId ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select a payee</option>
                {payees?.map((payee) => (
                  <option key={payee.id} value={payee.id}>
                    {payee.name} - {payee.accountNumber}
                  </option>
                ))}
              </select>
              {errors.payeeId && (
                <p className="mt-1 text-sm text-red-600">{errors.payeeId.message}</p>
              )}
            </div>

            <Input
              label="Amount"
              type="number"
              step="0.01"
              {...register('amount', { valueAsNumber: true })}
              error={errors.amount?.message}
            />

            <Input
              label="Reference"
              {...register('reference')}
              error={errors.reference?.message}
            />

            <Button type="submit" className="w-full" isLoading={isSubmitting}>
              Make Payment
            </Button>
          </form>
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Payments</h2>
        <div className="space-y-3">
          {payments?.map((payment) => (
            <div
              key={payment.id}
              className="bg-white rounded-xl p-4 shadow-md flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-gray-900">{payment.payeeName}</p>
                <p className="text-sm text-gray-500">{payment.reference}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {format(new Date(payment.date), 'dd MMM yyyy')}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">
                  -£{payment.amount.toLocaleString('en-GB', { minimumFractionDigits: 2 })}
                </p>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    payment.status === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : payment.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {payment.status}
                </span>
              </div>
            </div>
          ))}
          {(!payments || payments.length === 0) && (
            <p className="text-center text-gray-500 py-8">No payments yet</p>
          )}
        </div>
      </div>
    </div>
  )
}
