import { Check } from "lucide-react";

interface ProgressIndicatorProps {
    currentStep: number;
    steps: string[];
}

export const ProgressIndicator = ({
    currentStep,
    steps,
}: ProgressIndicatorProps) => {
    return (
        <div className="w-full mb-8">
            <div className="flex items-center justify-between">
                {steps.map((step, index) => {
                    const stepNumber = index + 1;
                    const isCompleted = stepNumber < currentStep;
                    const isCurrent = stepNumber === currentStep;

                    return (
                        <div key={index} className="flex items-center ">
                            {/* Step Circle */}
                            <div className="flex flex-col items-center">
                                <div
                                    className={`
                                    w-10 h-10 flex items-center justify-center border-2 transition-colors
                                    ${isCompleted
                                            ? 'bg-primary border-primary text-primary-foreground'
                                            : isCurrent
                                                ? 'bg-primary border-primary text-primary-foreground'
                                                : 'bg-background border-muted text-muted-foreground'
                                        }`}
                                >
                                    {isCompleted ? (
                                        <Check className="h-5 w-5" />
                                    ) : (
                                        <span className="font-semibold">{stepNumber}</span>
                                    )}
                                </div>
                                <span
                                    className={`mt-2 text-xs font-medium ${isCurrent || isCompleted
                                        ? 'text-foreground'
                                        : 'text-muted-foreground'
                                        }`}
                                >
                                    {step}
                                </span>
                            </div>
                            {index < steps.length - 1 && (
                                <div
                                    className={`flex-1 h-0.5 mx-2 ${isCompleted ? 'bg-primary' : 'bg-muted'
                                        }`}
                                />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}