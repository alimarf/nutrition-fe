import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import type { Meal } from '@/types'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface MealListProps {
    meals: Meal[]
    onDelete: (id: string) => void
}

const mealTypeLabels = {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner',
    snack: 'Snack',
}

const mealTypeColors = {
    breakfast: 'bg-yellow-500/10 text-yellow-600',
    lunch: 'bg-blue-500/10 text-blue-600',
    dinner: 'bg-purple-500/10 text-purple-600',
    snack: 'bg-green-500/10 text-green-600',
}

export function MealList({ meals, onDelete }: MealListProps) {
    if (meals.length === 0) {
        return (
            <div className="text-center py-8 text-muted-foreground">
                No meals logged yet. Add your first meal to get started!
            </div>
        )
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Meal</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Calories</TableHead>
                    <TableHead>Protein</TableHead>
                    <TableHead>Carbs</TableHead>
                    <TableHead>Fat</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {meals.map((meal) => (
                    <TableRow key={meal.id}>
                        <TableCell className='font-medium text-start'>{meal.name}</TableCell>
                        <TableCell className="text-start">
                            <Badge
                                variant='outline'
                                className={mealTypeColors[meal.mealType]}
                            >
                                {mealTypeLabels[meal.mealType]}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-start">{meal.calories} kcal</TableCell>
                        <TableCell className="text-start">{meal.protein || '-'} g</TableCell>
                        <TableCell className="text-start">{meal.carbs || '-'} g</TableCell>
                        <TableCell className="text-start">{meal.fat || '-'} g</TableCell>
                        <TableCell className="text-right">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onDelete(meal.id)}
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}

            </TableBody>
        </Table>
    )
}