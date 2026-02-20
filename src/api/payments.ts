import api from './api'

export interface Payment {
  id: string
  amount: number
  payeeId: string
  payeeName: string
  reference: string
  date: string
  status: 'pending' | 'completed' | 'failed'
}

export interface CreatePaymentDto {
  payeeId: string
  amount: number
  reference: string
}

export const createPayment = async (data: CreatePaymentDto): Promise<Payment> => {
  const response = await api.post('/payments', data)
  return response.data
}

export const getPayments = async (): Promise<Payment[]> => {
  const response = await api.get('/payments')
  return response.data
}
