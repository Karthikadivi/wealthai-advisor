
"use client";

import { useState } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { WealthWisdomForm } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ThumbsUp, TrendingUp, TrendingDown, Compass, PiggyBank, Landmark, Sparkles, Info, FileText } from 'lucide-react';
import { Alert, AlertDescription } from "@/components/ui/alert";
import { FormField, FormMessage } from '@/components/ui/form';

interface GoalSelectionStepProps {
    form: UseFormReturn<WealthWisdomForm>;
    onBack: () => void;
    onNext: () => void;
}

const goals = [
  { id: 'confidence', text: 'Feel more confident about my investment strategy', icon: ThumbsUp },
  { id: 'returns', text: 'Increase risk-adjusted returns', icon: TrendingUp },
  { id: 'protection', text: 'Increase downside protection', icon: TrendingDown },
  { id: 'recommendations', text: 'Get Personalized investment recommendations', icon: Compass },
  { id: 'taxes', text: 'Optimize taxes and investment fees', icon: PiggyBank },
  { id: 'netWorth', text: 'Keep track of my net worth in one place', icon: FileText },
  { id: 'insights', text: 'Get AI investing insights', icon: Sparkles },
];

export function GoalSelectionStep({ form, onBack, onNext }: GoalSelectionStepProps) {
  const selectedGoals = form.watch('goals') || [];

  const toggleGoal = (goalId: string) => {
    const currentGoals = form.getValues('goals') || [];
    const newGoals = currentGoals.includes(goalId)
      ? currentGoals.filter((g) => g !== goalId)
      : [...currentGoals, goalId];
    form.setValue('goals', newGoals, { shouldValidate: true });
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {goals.map((goal) => (
          <Card
            key={goal.id}
            className={cn(
              'cursor-pointer transition-all hover:shadow-md hover:border-primary',
              selectedGoals.includes(goal.id) && 'border-primary ring-2 ring-primary'
            )}
            onClick={() => toggleGoal(goal.id)}
          >
            <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-4 h-full">
              <div className={cn("flex items-center justify-center h-12 w-12 rounded-full bg-secondary", selectedGoals.includes(goal.id) && "bg-primary/20 text-primary")}>
                <goal.icon className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium">{goal.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
       <FormField
          control={form.control}
          name="goals"
          render={() => (
             <FormMessage className="text-center mb-4" />
          )}
        />


      <Alert className="max-w-2xl mx-auto mb-8 bg-transparent border-0 justify-center">
        <Info className="h-4 w-4" />
        <AlertDescription>
          The more we learn about your goals, the better we can make your experience.
        </AlertDescription>
      </Alert>

      <div className="flex justify-between items-center w-full max-w-2xl mx-auto">
        <Button variant="ghost" onClick={onBack}>Back</Button>
        <Button onClick={onNext}>Next</Button>
      </div>
    </div>
  );
}
