import { z } from 'zod'

export const payeeSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  accountNumber: z.string().regex(/^\d{8}$/, 'Account number must be 8 digits'),
  sortCode: z.string().regex(/^\d{6}$/, 'Sort code must be 6 digits'),
})

export type PayeeFormData = z.infer<typeof payeeSchema>
