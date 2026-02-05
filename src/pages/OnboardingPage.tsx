import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProgressIndicator } from '@/components/molecules/ProgressIndicator';
import { BodyMetricsStep } from '@/features/onboarding/components/BodyMetricsStep';

import { EatingPatternsStep } from '@/features/onboarding/components/EatingPatternsStep';
import { useAuthStore } from '@/stores/authStores';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { OnboardingData } from '@/types';
import { LifestyleStep } from '@/features/onboarding/components/LifestyleStep'

const onboardingSchema = z.object({
  bodyMetrics: z.object({
    age: z.number().min(13).max(120),
    height: z.number().min(100).max(250),
    weight: z.number().min(30).max(300),
    gender: z.enum(['male', 'female', 'other']),
  }),
  lifestyle: z.object({
    activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active', 'very-active']),
    goal: z.enum(['lose', 'maintain', 'gain']),
  }),
  eatingPatterns: z.object({
    mealFrequency: z.number().min(1).max(10),
    dietaryPreferences: z.array(z.string()),
    typicalMeals: z.array(z.string()),
  }),
});

const steps = ['Body Metrics', 'Lifestyle', 'Eating Patterns'];
const totalSteps = steps.length;

export const OnboardingPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();
  const { user, setUser } = useAuthStore();

  const methods = useForm<OnboardingData>({
    resolver: zodResolver(onboardingSchema),
    mode: 'onChange',
    defaultValues: {
      bodyMetrics: {
        age: user?.age || undefined,
        height: user?.height || undefined,
        weight: user?.weight || undefined,
        gender: user?.gender || undefined,
      },
      lifestyle: {
        activityLevel: user?.activityLevel || undefined,
        goal: user?.goal || undefined,
      },
      eatingPatterns: {
        mealFrequency: 3,
        dietaryPreferences: [],
        typicalMeals: [],
      },
    },
  });

  const { handleSubmit, trigger } = methods;

  const nextStep = async () => {
    let fieldsToValidate: (keyof OnboardingData)[] = [];

    if (currentStep === 1) {
      fieldsToValidate = ['bodyMetrics'];
    } else if (currentStep === 2) {
      fieldsToValidate = ['lifestyle'];
    }

    const isValid = await trigger(fieldsToValidate);

    if (isValid && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = (data: OnboardingData) => {
    // Update user dengan data onboarding
    if (user) {
      const updatedUser = {
        ...user,
        age: data.bodyMetrics.age,
        height: data.bodyMetrics.height,
        weight: data.bodyMetrics.weight,
        gender: data.bodyMetrics.gender,
        activityLevel: data.lifestyle.activityLevel,
        goal: data.lifestyle.goal,
      };
      setUser(updatedUser);
    }

    // Simpan data onboarding ke localStorage (optional)
    localStorage.setItem('onboarding_data', JSON.stringify(data));

    // Redirect ke dashboard
    navigate('/dashboard');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <BodyMetricsStep />;
      case 2:
        return <LifestyleStep />;
      case 3:
        return <EatingPatternsStep />;
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <ProgressIndicator
        currentStep={currentStep}
        steps={steps}
      />

      <Card>
        <CardContent className="p-6">
          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)}>
              {renderStep()}

              <div className="flex justify-between mt-8 pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Previous
                </Button>

                {currentStep < totalSteps ? (
                  <Button type="button" onClick={nextStep}>
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button type="submit">
                    Complete Setup
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </form>
          </FormProvider>
        </CardContent>
      </Card>
    </div>
  );
};