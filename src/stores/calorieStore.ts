import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Meal } from '@/types'

interface CalorieState {
    meals: Meal[]
    targetCalories: number
    addMeal: (meal: Omit<Meal, 'id' | 'timestamp'>) => void
    deleteMeal: (id: string) => void
    setTargetCalories: (target: number) => void
    getTodayMeals: () => Meal[]
    getTodayTotal: () => number
}

export const useCalorieStore = create<CalorieState>()(
    persist(
        (set, get) => ({
            meals: [],
            targetCalories: 2000,


            addMeal: (mealData) => {
                const newMeal: Meal = {
                    ...mealData,
                    id: Date.now().toString(),
                    timestamp: new Date().toISOString(),
                }
                set((state) => ({
                    meals: [...state.meals, newMeal],
                }))
            },

            deleteMeal: (id) => {
                set((state) => ({
                    meals: state.meals.filter((meal) => meal.id !== id),
                }))
            },

            setTargetCalories: (target) => {
                set({ targetCalories: target })
            },

            getTodayMeals: () => {
                const today = new Date().toDateString()
                return get().meals.filter((meal) => {
                    const mealDate = new Date(meal.timestamp).toDateString()
                    return mealDate === today
                })
            },

            getTodayTotal: () => {
                return get()
                    .getTodayMeals()
                    .reduce((total, meal) => total + meal.calories, 0)
            },
        }),
        {
            name: 'calorie-storage',
        }

    )
)