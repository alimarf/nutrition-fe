import { useFormContext } from 'react-hook-form';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import type { OnboardingData } from '@/types';
import { Activity, Target } from 'lucide-react';


const activityLevels = [
    { value: 'sedentary', label: 'Sedentary', desc: 'Little to no exercise' },
    { value: 'light', label: 'Light', desc: 'Light exercise 1-3 days/week' },
    { value: 'moderate', label: 'Moderate', desc: 'Moderate exercise 3-5 days/week' },
    { value: 'active', label: 'Active', desc: 'Hard exercise 6-7 days/week' },
    { value: 'very-active', label: 'Very Active', desc: 'Physical job or hard exercise daily' },
];

const goals = [
    { value: 'lose', label: 'Lose Weight', desc: 'Reduce body weight' },
    { value: 'maintain', label: 'Maintain Weight', desc: 'Keep current weight' },
    { value: 'gain', label: 'Gain Weight', desc: 'Increase body weight' },
];


export const LifestyleStep = () => {
    const {
        formState: { errors },
        setValue,
        watch,
    } = useFormContext<OnboardingData>();

    const activityLevel = watch('lifestyle.activityLevel');
    const goal = watch('lifestyle.goal');

    return (
        <div className='space-y-6'>
            <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                    Your Lifestyle
                </h2>
                <p className="text-muted-foreground">
                    Help us understand your activity level and goals
                </p>
            </div>

            {/* Activity Level */}
            <div className="space-y-2">
                <Label className='flex items-center gap-2'>
                    <Activity className='w-4 h-4' />
                    Activity Level
                </Label>

            <Select
                value={activityLevel || ''}
                onValueChange={(value) =>
                    setValue(
                        'lifestyle.activityLevel',
                        value as OnboardingData['lifestyle']['activityLevel']
                    )
                }
            >
                <SelectTrigger
                    className={errors.lifestyle?.activityLevel ? 'border-destructive' : ''}
                >
                    <SelectValue placeholder="Select your activity level" />
                </SelectTrigger>
                <SelectContent>
                    {activityLevels.map((level) => (
                        <SelectItem key={level.value} value={level.value}>
                            <div className='flex flex-col items-start'>
                                <div className="font-medium">{level.label}</div>
                                <div className="text-xs text-muted-foreground">{level.desc}</div>
                            </div>
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            {errors.lifestyle?.activityLevel && (
                <p className="text-sm text-destructive">
                    {errors.lifestyle.activityLevel.message}
                </p>
            )}
            </div>

            {/* Goal */}
            <div className="space-y-2">
                <Label className="flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Your Goal
                </Label>
                <div className="grid gap-3">
                    {goals.map((goalOption) => (
                        <Card
                            key={goalOption.value}
                            className={`cursor-pointer transition-colors ${goal === goalOption.value
                                    ? 'border-primary bg-primary/5'
                                    : 'hover:border-primary/50'
                                }`}
                            onClick={() =>
                                setValue(
                                    'lifestyle.goal',
                                    goalOption.value as OnboardingData['lifestyle']['goal']
                                )
                            }
                        >
                            <CardContent className="p-4">
                                <div className="font-medium">{goalOption.label}</div>
                                <div className="text-sm text-muted-foreground">{goalOption.desc}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
                {errors.lifestyle?.goal && (
                    <p className="text-sm text-destructive">
                        {errors.lifestyle.goal.message}
                    </p>
                )}
            </div>
        </div>
    );
}