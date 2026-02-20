// Storage: localStorage with optional Supabase sync for cross-device

import { supabase } from './supabase'

export interface Transaction {
  id: string
  amount: number
  description: string
  date: string
  type: 'income' | 'expense'
  category?: string
}

export interface UserProfile {
  name: string
  email: string
  phone?: string
  address?: string
}

const STORAGE_KEYS = {
  TRANSACTIONS: 'lloyds_transactions',
  BALANCE: 'lloyds_balance',
  PROFILE: 'lloyds_profile',
}

const BALANCE_ROW_ID = 'default'
const INITIAL_BALANCE = 2000

// --- Supabase (cross-device sync) ---
async function getTransactionsFromSupabase(): Promise<Transaction[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('date', { ascending: false })
  if (error) throw error
  if (!data || data.length === 0) {
    const initial: Transaction = {
      id: '1',
      amount: INITIAL_BALANCE,
      description: 'Top-up',
      date: new Date().toISOString(),
      type: 'income',
    }
    await supabase.from('transactions').insert({ id: initial.id, amount: initial.amount, description: initial.description, date: initial.date, type: initial.type })
    return [initial]
  }
  return data as Transaction[]
}

async function getBalanceFromSupabase(): Promise<number> {
  if (!supabase) return INITIAL_BALANCE
  const { data, error } = await supabase.from('balance').select('value').eq('id', BALANCE_ROW_ID).single()
  if (error || data == null) {
    await supabase.from('balance').upsert({ id: BALANCE_ROW_ID, value: INITIAL_BALANCE })
    return INITIAL_BALANCE
  }
  return Number(data.value)
}

async function addTransactionToSupabase(transaction: Omit<Transaction, 'id' | 'date'>): Promise<Transaction> {
  if (!supabase) throw new Error('Supabase not configured')
  const newTransaction: Transaction = {
    ...transaction,
    id: Date.now().toString(),
    date: new Date().toISOString(),
  }
  await supabase.from('transactions').insert({
    id: newTransaction.id,
    amount: newTransaction.amount,
    description: newTransaction.description,
    date: newTransaction.date,
    type: newTransaction.type,
  })
  const currentBalance = await getBalanceFromSupabase()
  const newBalance =
    transaction.type === 'income' ? currentBalance + transaction.amount : currentBalance - transaction.amount
  await supabase.from('balance').upsert({ id: BALANCE_ROW_ID, value: newBalance })
  return newTransaction
}

// --- Local storage (fallback) ---
function getTransactionsLocal(): Transaction[] {
  const stored = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)
  if (stored) {
    let transactions: Transaction[] = JSON.parse(stored)
    const needsSave = transactions.some((t) => t.description === 'Пополнение')
    if (needsSave) {
      transactions = transactions.map((t) =>
        t.description === 'Пополнение' ? { ...t, description: 'Top-up' } : t
      )
      saveTransactionsLocal(transactions)
    }
    if (transactions.length === 0) {
      const initial = makeInitialTransaction()
      saveTransactionsLocal([initial])
      return [initial]
    }
    return transactions
  }
  const initial = makeInitialTransaction()
  saveTransactionsLocal([initial])
  return [initial]
}

function makeInitialTransaction(): Transaction {
  return {
    id: '1',
    amount: INITIAL_BALANCE,
    description: 'Top-up',
    date: new Date().toISOString(),
    type: 'income',
  }
}

function saveTransactionsLocal(transactions: Transaction[]): void {
  localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions))
}

function getBalanceLocal(): number {
  const stored = localStorage.getItem(STORAGE_KEYS.BALANCE)
  if (stored) return parseFloat(stored)
  saveBalanceLocal(INITIAL_BALANCE)
  return INITIAL_BALANCE
}

function saveBalanceLocal(balance: number): void {
  localStorage.setItem(STORAGE_KEYS.BALANCE, balance.toString())
}

// --- Public API (async, works with Supabase or localStorage) ---
export async function getTransactions(): Promise<Transaction[]> {
  if (supabase) return getTransactionsFromSupabase()
  return Promise.resolve(getTransactionsLocal())
}

export function saveTransactions(transactions: Transaction[]): void {
  saveTransactionsLocal(transactions)
}

export async function addTransaction(
  transaction: Omit<Transaction, 'id' | 'date'>
): Promise<Transaction> {
  if (supabase) return addTransactionToSupabase(transaction)
  const transactions = getTransactionsLocal()
  const newTransaction: Transaction = {
    ...transaction,
    id: Date.now().toString(),
    date: new Date().toISOString(),
  }
  saveTransactionsLocal([newTransaction, ...transactions])
  const currentBalance = getBalanceLocal()
  const newBalance =
    transaction.type === 'income' ? currentBalance + transaction.amount : currentBalance - transaction.amount
  saveBalanceLocal(newBalance)
  return Promise.resolve(newTransaction)
}

export async function getBalance(): Promise<number> {
  if (supabase) return getBalanceFromSupabase()
  return Promise.resolve(getBalanceLocal())
}

export function saveBalance(balance: number): void {
  saveBalanceLocal(balance)
}

const FIXED_PROFILE: UserProfile = {
  name: 'Yuriy Koshkarov',
  email: 'koshkarov@gmail.com',
  phone: '+44 7510 529 732',
  address: 'London, UK',
}

export const getProfile = (): UserProfile => {
  return { ...FIXED_PROFILE }
}

export const saveProfile = (profile: UserProfile): void => {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile))
}
