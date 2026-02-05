import { useCalorieStore } from '@/stores/calorieStore'
import { CalorieCard } from '@/components/molecules/CalorieCard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MealForm } from '@/features/calories/components/MealForm'
import type { MealFormData } from '@/features/calories/components/MealForm'
import { MealList } from '@/features/calories/components/MealList'
import { Target } from 'lucide-react'

export function CaloriesPage() {
    const {
        getTodayMeals,
        getTodayTotal,
        targetCalories,
        addMeal,
        deleteMeal,
        setTargetCalories,
    } = useCalorieStore()

    const todayMeals = getTodayMeals()
    const todayTotal = getTodayTotal()
    const remaining = targetCalories - todayTotal

    const handleAddMeal = (data: MealFormData) => {
        addMeal({
            name: data.name,
            calories: data.calories,
            protein: data.protein,
            carbs: data.carbs,
            fat: data.fat,
            mealType: data.mealType,
        })
    }

    return (
        <div className='container mx-auto px-4 py-8'>
            <div className='mb-8'>
                <h1 className='text-3xl font-bold text-foreground mb-2'>
                    Calorie Tracking
                </h1>
                <p className="text-muted-foreground">
                    Track your daily calorie intake and stay on target
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-6">
                <div className="lg:col-span-2">
                    <CalorieCard
                        current={todayTotal}
                        target={targetCalories}
                        remaining={remaining}
                    />
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Target className="h-5 w-5" />
                            Daily Target
                        </CardTitle>
                        <CardDescription>Set your daily calorie goal</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <input
                                type="range"
                                min="1200"
                                max="4000"
                                step="50"
                                value={targetCalories}
                                onChange={(e) => setTargetCalories(Number(e.target.value))}
                                className="w-full"
                            />
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <span>1200</span>
                                <span className="font-semibold text-foreground">
                                    {targetCalories} kcal
                                </span>
                                <span>4000</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className='flex flex-col items-start'>
                            <CardTitle>Today's Meals</CardTitle>
                            <CardDescription>
                                {todayMeals.length} meal{todayMeals.length !== 1 ? 's' : ''} logged today
                            </CardDescription>
                        </div>
                        <MealForm onSubmit={handleAddMeal} />
                    </div>
                </CardHeader>
                <CardContent>
                    <MealList meals={todayMeals} onDelete={deleteMeal} />
                </CardContent>
            </Card>
        </div>
    )
}