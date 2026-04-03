export type Category = 'food' | 'transport' | 'entertainment' | 'health' | 'shopping' | 'other'

export interface Expense {
  id: number
  amount: number
  category: Category
  description: string
  date: string
}