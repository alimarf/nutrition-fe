import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingDown, TrendingUp } from 'lucide-react';
import type { Projection } from '@/types';

interface ProjectionCardProps {
  period: string;
  projection: Projection;
  currentWeight: number;
}

export const ProjectionCard = ({ period, projection, currentWeight }: ProjectionCardProps) => {
  const weightChange = projection.weight - currentWeight;
  const isWeightLoss = weightChange < 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{period}</CardTitle>
        <CardDescription>Projected outcomes</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Weight</span>
          <div className="flex items-center gap-2">
            <span className="font-semibold">{projection.weight} kg</span>
            {isWeightLoss ? (
              <TrendingDown className="h-4 w-4 text-green-600" />
            ) : (
              <TrendingUp className="h-4 w-4 text-red-600" />
            )}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">BMI</span>
          <span className="font-semibold">{projection.bmi}</span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t">
          <span className="text-sm text-muted-foreground">Health Score</span>
          <span className="text-lg font-bold text-primary">{projection.healthScore}</span>
        </div>
      </CardContent>
    </Card>
  );
};