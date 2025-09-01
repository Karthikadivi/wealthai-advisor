"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { WealthWisdomForm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Sparkles, Loader2 } from 'lucide-react';

interface PortfolioStepProps {
  form: UseFormReturn<WealthWisdomForm>;
  onBack: () => void;
  isSubmitting: boolean;
}

export function PortfolioStep({ form, onBack, isSubmitting }: PortfolioStepProps) {
  return (
    <div className="space-y-6">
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

      <div className="flex justify-between pt-4">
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
