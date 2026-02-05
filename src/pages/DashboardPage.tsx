import { useAuthStore } from '@/stores/authStores';
import { mockDailyCalories, mockProjections, mockInsights } from '@/lib/mock/data';
import { StatCard, CalorieCard, InsightCard, ProjectionCard } from '@/components/molecules';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Calendar,
  Target,
  TrendingUp,
  Heart,
  ArrowRight,
  User
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const DashboardPage = () => {
  const { user } = useAuthStore();
  const currentWeight = user?.weight || 75;

  return (
    <div className='container mx-auto px-4 py-8'>
      {/* Welcome Section */}
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-foreground mb-2'>
          Welcome back, {user?.name || 'User'}! 👋
        </h1>
        <p className='text-muted-foreground'>
          Here's your health overview for today
        </p>
      </div>

      {/* Quick Stats */}
      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6'>
        <StatCard
          title="Current Weight"
          value={`${currentWeight} kg`}
          icon={<User className="h-4 w-4" />}
          description="Your current weight"
        />
        <StatCard
          title="BMI"
          value={(currentWeight / Math.pow((user?.height || 175) / 100, 2)).toFixed(1)}
          icon={<Target className="h-4 w-4" />}
          description="Body Mass Index"
        />
        <StatCard
          title="Health Score"
          value={mockProjections['1month'].healthScore}
          icon={<Heart className="h-4 w-4" />}
          description="Based on your habits"
          trend={{ value: 5, isPositive: true }}
        />
        <StatCard
          title="Days Active"
          value="7"
          icon={<Calendar className="h-4 w-4" />}
          description="This week"
        />
      </div>

      {/* Main Content Grid */}
      <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-6'>
        {/* Daily Calories Card */}
        <div className="lg:col-span-2">
          <CalorieCard
            current={mockDailyCalories.current}
            target={mockDailyCalories.target}
            remaining={mockDailyCalories.remaining}
          />
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/onboarding">
                <Target className="mr-2 h-4 w-4" />
                Update Goals
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/calories">
                <TrendingUp className="mr-2 h-4 w-4" />
                Log Meal
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/insights">
                <Heart className="mr-2 h-4 w-4" />
                View Insights
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Insights Section */}
      <div className='mb-6'>
        <div className='flex items-center justify-between mb-4'>
          <div className='text-start'>
            <h2 className='text-2xl font-bold text-foreground'>Recent Insights</h2>
            <p className="text-sm text-muted-foreground">
              AI-powered coaching recommendations
            </p>
          </div>
          <Button variant="ghost" asChild>
            <Link to="/insights">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {mockInsights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      </div>

      {/* Future Projections */}
      <div>
        <div className='flex items-center justify-between mb-4'>
          <div>
            <h2 className='text-2xl text-start font-bold text-foreground'>Future Projections</h2>
            <p className="text-sm text-muted-foreground">
              See how your habits affect your future
            </p>
          </div>

          <Button variant='ghost' asChild>
            <Link to='/projections'>
              View Details
              <ArrowRight className='ml-2 h-4 w-4' />
            </Link>
          </Button>
        </div>
        <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
          <ProjectionCard
            period="1 Month"
            projection={mockProjections['1month']}
            currentWeight={currentWeight}
          />
          <ProjectionCard
            period="3 Months"
            projection={mockProjections['3months']}
            currentWeight={currentWeight}
          />
          <ProjectionCard
            period="6 Months"
            projection={mockProjections['6months']}
            currentWeight={currentWeight}
          />
          <ProjectionCard
            period="12 Months"
            projection={mockProjections['12months']}
            currentWeight={currentWeight}
          />
        </div>
      </div>
    </div>
  );
};