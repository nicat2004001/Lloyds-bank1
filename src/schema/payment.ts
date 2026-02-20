import { z } from 'zod'

export const paymentSchema = z.object({
  payeeId: z.string().min(1, 'Please select a payee'),
  amount: z.number().positive('Amount must be greater than 0'),
  reference: z.string().min(1, 'Reference is required'),
})

export type PaymentFormData = z.infer<typeof paymentSchema>
