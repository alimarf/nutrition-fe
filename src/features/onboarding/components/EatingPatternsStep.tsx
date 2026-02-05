import { useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { OnboardingData } from '@/types';
import { Utensils } from 'lucide-react';

const dietaryOptions = [
    'Vegetarian',
    'Vegan',
    'Pescatarian',
    'Keto',
    'Paleo',
    'Gluten-Free',
    'Dairy-Free',
    'No Restrictions',
];

const typicalMeals = [
    'Breakfast',
    'Lunch',
    'Dinner',
    'Snacks',
    'Late Night',
];


export const EatingPatternsStep = () => {
    const {
        register,
        formState: { errors },
        setValue,
        watch,
    } = useFormContext<OnboardingData>();


    const dietaryPreferences = watch('eatingPatterns.dietaryPreferences') || [];
    const typicalMealsSelected = watch('eatingPatterns.typicalMeals') || [];


    const toggleDietaryPreference = (pref: string) => {
        const current = dietaryPreferences;
        const updated = current.includes(pref)
            ? current.filter((p) => p !== pref)
            : [...current, pref];
        setValue('eatingPatterns.dietaryPreferences', updated);
    };

    const toggleTypicalMeal = (meal: string) => {
        const current = typicalMealsSelected;
        const updated = current.includes(meal)
            ? current.filter((m) => m !== meal)
            : [...current, meal];
        setValue('eatingPatterns.typicalMeals', updated);
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                    Your Eating Patterns
                </h2>
                <p className="text-muted-foreground">
                    Tell us about your eating habits and preferences
                </p>
            </div>

            {/* Meal Frequency */}
            <div className="space-y-2">
                <Label htmlFor="mealFrequency">How many meals do you typically eat per day?</Label>
                <Input
                    id="mealFrequency"
                    type="number"
                    placeholder="3"
                    min="1"
                    max="10"
                    {...register('eatingPatterns.mealFrequency', {
                        valueAsNumber: true,
                        min: { value: 1, message: 'Must be at least 1 meal' },
                        max: { value: 10, message: 'Please enter a valid number' },
                    })}
                    className={errors.eatingPatterns?.mealFrequency ? 'border-destructive' : ''}
                />
                {errors.eatingPatterns?.mealFrequency && (
                    <p className="text-sm text-destructive">
                        {errors.eatingPatterns.mealFrequency.message}
                    </p>
                )}
            </div>

            {/* Dietary Preferences */}
            <div className="space-y-2">
                <Label>Dietary Preferences (select all that apply)</Label>
                <div className="flex flex-wrap gap-2">
                    {dietaryOptions.map((option) => (
                        <Badge
                            key={option}
                            variant={dietaryPreferences.includes(option) ? 'default' : 'outline'}
                            className="cursor-pointer"
                            onClick={() => toggleDietaryPreference(option)}
                        >
                            {option}
                        </Badge>
                    ))}
                </div>
            </div>

            {/* Typical Meals */}
            <div className="space-y-2">
                <Label className="flex items-center gap-2">
                    <Utensils className="h-4 w-4" />
                    When do you typically eat? (select all that apply)
                </Label>
                <div className="grid gap-2">
                    {typicalMeals.map((meal) => (
                        <Card
                            key={meal}
                            className={`cursor-pointer transition-colors ${typicalMealsSelected.includes(meal)
                                    ? 'border-primary bg-primary/5'
                                    : 'hover:border-primary/50'
                                }`}
                            onClick={() => toggleTypicalMeal(meal)}
                        >
                            <CardContent className="p-3">
                                <div className="font-medium">{meal}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}