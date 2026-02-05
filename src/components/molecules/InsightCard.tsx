import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, TrendingUp, AlertCircle, Award } from 'lucide-react';
import type { Insight } from '@/types';


interface InsightCardProps {
    insight: Insight;
}

const insightIcons = {
    coaching: Lightbulb,
    suggestion: TrendingUp,
    warning: AlertCircle,
    achievement: Award,
};

const insightColors = {
    coaching: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    suggestion: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
    warning: 'bg-orange-500/10 text-orange-600 border-orange-500/20',
    achievement: 'bg-green-500/10 text-green-600 border-green-500/20',
};

export const InsightCard = ({ insight }: InsightCardProps) => {
    const Icon = insightIcons[insight.type];
    const colorClass = insightColors[insight.type];

    return (
        <Card className='border l-4' style={{ borderLeftColor: `var(--${insight.type === 'coaching' ? 'primary' : insight.type})` }} >
            <CardHeader className='pb-3'>
                <div className='flex item-start justify-between'>
                    <div className='flex items-center gap-2'>
                        <Icon className='h-4 w-4' />
                        <CardTitle className="text-base">{insight.title}</CardTitle>
                    </div>
                    <Badge variant="outline" className={colorClass}>
                        {insight.type}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <CardDescription className='text-sm'>{insight.message}</CardDescription>
                <p className="text-xs text-muted-foreground mt-2">
                    {new Date(insight.date).toLocaleDateString()}
                </p>
            </CardContent>
        </Card>
    );


};