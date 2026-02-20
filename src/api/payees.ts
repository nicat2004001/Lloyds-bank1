import api from './api'

export interface Payee {
  id: string
  name: string
  accountNumber: string
  sortCode: string
}

export interface CreatePayeeDto {
  name: string
  accountNumber: string
  sortCode: string
}

export const getPayees = async (): Promise<Payee[]> => {
  const response = await api.get('/payees')
  return response.data
}

export const createPayee = async (data: CreatePayeeDto): Promise<Payee> => {
  const response = await api.post('/payees', data)
  return response.data
}

export const deletePayee = async (id: string): Promise<void> => {
  await api.delete(`/payees/${id}`)
}
