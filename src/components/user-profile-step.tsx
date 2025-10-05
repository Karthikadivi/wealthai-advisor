
"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { WealthWisdomForm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface UserProfileStepProps {
  form: UseFormReturn<WealthWisdomForm>;
  onBack: () => void;
  onNext: () => void;
}

export function UserProfileStep({ form, onBack, onNext }: UserProfileStepProps) {
  return (
    <div className="space-y-6">
      <FormField
        control={form.control}
        name="age"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Age</FormLabel>
            <FormControl>
              <Input type="number" placeholder="e.g., 30" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

       <div className="space-y-2">
         <FormField
          control={form.control}
          name="incomeType"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Income Frequency</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex items-center space-x-4"
                >
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="Annual" />
                    </FormControl>
                    <FormLabel className="font-normal">Annual</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="Monthly" />
                    </FormControl>
                    <FormLabel className="font-normal">Monthly</FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
            control={form.control}
            name="income"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Income (in ₹)</FormLabel>
                <FormControl>
                <Input type="number" placeholder="e.g., 1000000" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
       </div>

      <FormField
        control={form.control}
        name="investmentGoal"
        render={({ field }) => (
          <FormItem>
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

      <div className="flex justify-between pt-4">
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
