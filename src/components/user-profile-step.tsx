
"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { WealthWisdomForm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Target } from 'lucide-react';

interface UserProfileStepProps {
  form: UseFormReturn<WealthWisdomForm>;
  onBack: () => void;
  onNext: () => void;
}

export function UserProfileStep({ form, onBack, onNext }: UserProfileStepProps) {
  return (
    <div className="w-full max-w-sm mx-auto">
        <Card>
            <CardContent className="p-6 flex items-center gap-4">
                 <div className="p-3 bg-secondary rounded-full">
                    <Target className="h-6 w-6 text-primary" />
                </div>
                <FormField
                    control={form.control}
                    name="investmentGoal"
                    render={({ field }) => (
                    <FormItem className="flex-grow">
                        <FormLabel>Primary Investment Goal</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="Select a goal" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="Retirement">Retirement</SelectItem>
                            <SelectItem value="Education">Education</SelectItem>
                            <SelectItem value="Wealth Creation">Wealth Creation</SelectItem>
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </CardContent>
        </Card>


      <div className="flex justify-between pt-8">
        <Button type="button" variant="ghost" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button type="button" onClick={onNext} className="bg-primary hover:bg-primary/90">
          Next <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
