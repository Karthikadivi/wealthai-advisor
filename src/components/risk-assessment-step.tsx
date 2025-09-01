"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { WealthWisdomForm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Slider } from '@/components/ui/slider';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface RiskAssessmentStepProps {
  form: UseFormReturn<WealthWisdomForm>;
  onBack: () => void;
  onNext: () => void;
}

export function RiskAssessmentStep({ form, onBack, onNext }: RiskAssessmentStepProps) {
  return (
    <div className="space-y-8">
      <FormField
        control={form.control}
        name="riskTolerance"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Risk Tolerance (1-5)</FormLabel>
            <FormControl>
              <Slider
                defaultValue={[field.value]}
                onValueChange={(value) => field.onChange(value[0])}
                max={5}
                min={1}
                step={1}
              />
            </FormControl>
             <div className="flex justify-between text-xs text-muted-foreground">
                <span>Low</span>
                <span>Medium</span>
                <span>High</span>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="comfortWithMarketFluctuations"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Comfort with Market Fluctuations (1-5)</FormLabel>
            <FormControl>
              <Slider
                defaultValue={[field.value]}
                onValueChange={(value) => field.onChange(value[0])}
                max={5}
                min={1}
                step={1}
              />
            </FormControl>
             <div className="flex justify-between text-xs text-muted-foreground">
                <span>Very Uncomfortable</span>
                <span>Neutral</span>
                <span>Very Comfortable</span>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="flex justify-between pt-4">
        <Button type="button" variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button type="button" onClick={onNext} className="bg-accent hover:bg-accent/90 text-accent-foreground">
          Next <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
