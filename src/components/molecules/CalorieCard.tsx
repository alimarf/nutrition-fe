import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Flame } from 'lucide-react';

interface CalorieCardProps {
    current: number;
    target: number;
    remaining: number;
}

export const CalorieCard = ({ current, target, remaining
}: CalorieCardProps) => {
    const percentage = (current / target) * 100;
    const isOverTarget = current > target;

    return (
        <Card>
            <CardHeader>
                <div className='flex items-center justify-between'>
                    <div>
                        <CardTitle className='flex items-center gap-2'>
                            <Flame className='h-5 w-5 text-orange-500' />
                            Daily Calories
                        </CardTitle>
                        <CardDescription>Track your calorie intake today</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className='space-y-4'>
                <div className='space-y-2'>
                    <div className='flex justifFy-between gap-2 text-sm'>
                        <span className='text-muted-foreground'>Consumed</span>
                        <span className='font-semibold'>{current} / {target} kcal</span>
                    </div>
                    <Progress value={percentage > 100 ? 100 : percentage} className="h-2" />
                </div>
                <div className='flex items-center justify-between pt-2 border-t'>
                    <span className='text-sm text-muted-foreground'>Remaining</span>
                    <span className={`text-lg font-bold ${isOverTarget ? 'text-red-600' : 'text-green-600'}`}>
                        {isOverTarget ? `+${Math.abs(remaining)}` : remaining} kcal
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}