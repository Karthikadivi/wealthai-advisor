
"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { WealthWisdomForm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Sparkles, Loader2, UserCheck, Briefcase } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';

interface PortfolioStepProps {
  form: UseFormReturn<WealthWisdomForm>;
  onBack: () => void;
  isSubmitting: boolean;
}

export function PortfolioStep({ form, onBack, isSubmitting }: PortfolioStepProps) {
  const portfolioStatus = form.watch('portfolioStatus');

  return (
    <div className="w-full max-w-xl mx-auto">
      <FormField
        control={form.control}
        name="portfolioStatus"
        render={({ field }) => (
          <FormItem className="space-y-3 mb-8">
            <FormControl>
              <RadioGroup
                onValueChange={field.onChange}
                defaultValue={field.value}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <FormItem>
                  <FormControl>
                    <Card
                      className={cn(
                        'cursor-pointer transition-all hover:shadow-md hover:border-primary',
                        field.value === 'beginner' && 'border-primary ring-2 ring-primary'
                      )}
                      onClick={() => form.setValue('portfolioStatus', 'beginner')}
                    >
                      <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-4 h-full">
                        <div className={cn("flex items-center justify-center h-12 w-12 rounded-full bg-secondary", field.value === 'beginner' && "bg-primary/20 text-primary")}>
                          <UserCheck className="h-6 w-6" />
                        </div>
                        <Label htmlFor="beginner-radio" className="font-semibold text-base cursor-pointer">
                          I'm just getting started
                        </Label>
                        <RadioGroupItem value="beginner" id="beginner-radio" className="sr-only" />
                      </CardContent>
                    </Card>
                  </FormControl>
                </FormItem>
                <FormItem>
                  <FormControl>
                     <Card
                      className={cn(
                        'cursor-pointer transition-all hover:shadow-md hover:border-primary',
                        field.value === 'existing' && 'border-primary ring-2 ring-primary'
                      )}
                      onClick={() => form.setValue('portfolioStatus', 'existing')}
                    >
                      <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-4 h-full">
                         <div className={cn("flex items-center justify-center h-12 w-12 rounded-full bg-secondary", field.value === 'existing' && "bg-primary/20 text-primary")}>
                          <Briefcase className="h-6 w-6" />
                        </div>
                        <Label htmlFor="existing-radio" className="font-semibold text-base cursor-pointer">
                          I have an existing portfolio
                        </Label>
                        <RadioGroupItem value="existing" id="existing-radio" className="sr-only" />
                      </CardContent>
                    </Card>
                  </FormControl>
                </FormItem>
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {portfolioStatus === 'existing' && (
        <div className="space-y-6 animate-fade-in">
          <FormField
            control={form.control}
            name="mutualFunds"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Current Mutual Funds Investment (in ₹)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 50000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="sips"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Current SIPs Investment (in ₹)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 25000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="fds"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Current Fixed Deposits (FDs) (in ₹)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 100000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      )}

      <div className="flex justify-between pt-8">
        <Button type="button" variant="outline" onClick={onBack} disabled={isSubmitting}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button type="submit" disabled={isSubmitting} className="bg-primary hover:bg-primary/90">
          {isSubmitting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Generate My Plan
        </Button>
      </div>
    </div>
  );
}
