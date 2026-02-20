import api from './api'

export interface Card {
  id: string
  cardNumber: string
  cardholderName: string
  expiryDate: string
  cvv: string
  type: 'debit' | 'credit'
  isFrozen: boolean
  brand?: 'visa' | 'mastercard'
}

// Mock Visa card data (cardholderName overridden by profile in UI)
const mockVisaCard: Card = {
  id: '1',
  cardNumber: '4539880247162847',
  cardholderName: '',
  expiryDate: '12/26',
  cvv: '487',
  type: 'debit',
  isFrozen: false,
  brand: 'visa',
}

export const getCards = async (): Promise<Card[]> => {
  try {
    const response = await api.get('/cards')
    return response.data
  } catch (error) {
    // Return mock card if API fails
    return [mockVisaCard]
  }
}

export const getCardById = async (id: string): Promise<Card> => {
  try {
    const response = await api.get(`/cards/${id}`)
    return response.data
  } catch (error) {
    // Return mock card if API fails
    if (id === '1') {
      return mockVisaCard
    }
    throw error
  }
}

export const freezeCard = async (id: string): Promise<Card> => {
  try {
    const response = await api.post(`/cards/${id}/freeze`)
    return response.data
  } catch (error) {
    // Mock freeze
    const card = { ...mockVisaCard, isFrozen: true }
    return card
  }
}

export const unfreezeCard = async (id: string): Promise<Card> => {
  try {
    const response = await api.post(`/cards/${id}/unfreeze`)
    return response.data
  } catch (error) {
    // Mock unfreeze
    const card = { ...mockVisaCard, isFrozen: false }
    return card
  }
}
