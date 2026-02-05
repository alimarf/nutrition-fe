import { useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { OnboardingData } from '@/types';


export const BodyMetricsStep = () => {
    const {
        register,
        formState: { errors },
        setValue,
        watch,
    } = useFormContext<OnboardingData>();

    const gender = watch('bodyMetrics.gender');

    return (
        <div className='space-y-6'>
            <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                    Tell us about yourself
                </h2>
                <p className="text-muted-foreground">
                    We'll use this information to personalize your experience
                </p>
            </div>

            {/* Age */}
            <div className='space-y-2'>
                <Label htmlFor='age'>Age</Label>
                <Input
                    id="age"
                    type="number"
                    placeholder="25"
                    {...register('bodyMetrics.age', {
                        valueAsNumber: true,
                        min: { value: 13, message: 'Must be at least 13 years old' },
                        max: { value: 120, message: 'Please enter a valid age' },
                    })}
                    className={errors.bodyMetrics?.age ? 'border-destructive' : ''}
                />
                {errors.bodyMetrics?.age && (
                    <p className="text-sm text-destructive">
                        {errors.bodyMetrics.age.message}
                    </p>
                )}
            </div>

            {/* Gender */}
            <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select
                    value={gender || ''}
                    onValueChange={(value) =>
                        setValue('bodyMetrics.gender', value as 'male' | 'female' | 'other')
                    }
                >
                    <SelectTrigger
                        className={errors.bodyMetrics?.gender ? 'border-destructive' : ''}
                    >
                        <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                </Select>
                {errors.bodyMetrics?.gender && (
                    <p className="text-sm text-destructive">
                        {errors.bodyMetrics.gender.message}
                    </p>
                )}
            </div>

            {/* Height */}
            <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                    id="height"
                    type="number"
                    placeholder="175"
                    {...register('bodyMetrics.height', {
                        valueAsNumber: true,
                        min: { value: 100, message: 'Height must be at least 100 cm' },
                        max: { value: 250, message: 'Please enter a valid height' },
                    })}
                    className={errors.bodyMetrics?.height ? 'border-destructive' : ''}
                />
                {errors.bodyMetrics?.height && (
                    <p className="text-sm text-destructive">
                        {errors.bodyMetrics.height.message}
                    </p>
                )}
            </div>

            {/* Weight */}
            <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                    id="weight"
                    type="number"
                    placeholder="70"
                    step="0.1"
                    {...register('bodyMetrics.weight', {
                        valueAsNumber: true,
                        min: { value: 30, message: 'Weight must be at least 30 kg' },
                        max: { value: 300, message: 'Please enter a valid weight' },
                    })}
                    className={errors.bodyMetrics?.weight ? 'border-destructive' : ''}
                />
                {errors.bodyMetrics?.weight && (
                    <p className="text-sm text-destructive">
                        {errors.bodyMetrics.weight.message}
                    </p>
                )}
            </div>
        </div>
    );
}