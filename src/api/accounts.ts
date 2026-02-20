import api from './api'

export interface Account {
  id: string
  name: string
  accountNumber: string
  balance: number
  type: 'current' | 'savings' | 'credit'
}

export const getAccounts = async (): Promise<Account[]> => {
  try {
    const response = await api.get('/accounts')
    return response.data
  } catch (error) {
    // Return mock account with balance from storage
    const balance = parseFloat(localStorage.getItem('lloyds_balance') || '2000')
    return [
      {
        id: '1',
        name: 'Current Account',
        accountNumber: '****1234',
        balance: balance,
        type: 'current',
      },
    ]
  }
}

export const getAccountById = async (id: string): Promise<Account> => {
  const response = await api.get(`/accounts/${id}`)
  return response.data
}
