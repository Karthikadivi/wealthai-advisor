
"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { WealthWisdomForm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DollarSign, Info } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface NetWorthStepProps {
  form: UseFormReturn<WealthWisdomForm>;
  onBack: () => void;
  onNext: () => void;
}

const netWorthRanges = [
    "Less than $100k",
    "$100k-$500k",
    "$500k-$1M",
    "$1M-$3M",
    "More than $3M+",
];

const currencies = ["USD", "EUR", "GBP", "JPY", "CAD", "AUD", "INR"];


export function NetWorthStep({ form, onBack, onNext }: NetWorthStepProps) {

  return (
    <div className="w-full max-w-lg mx-auto">
        <Card>
            <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-4">
                 <FormField
                    control={form.control}
                    name="netWorth"
                    render={({ field }) => (
                    <FormItem className="flex-grow w-full">
                        <FormLabel>Net worth estimation</FormLabel>
                         <div className="relative">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                <DollarSign className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger className="pl-10">
                                    <SelectValue placeholder="Select a range" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {netWorthRanges.map(range => (
                                    <SelectItem key={range} value={range}>{range}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="currency"
                    render={({ field }) => (
                    <FormItem className="w-full sm:w-auto">
                        <FormLabel>Base Currency</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="Select currency" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                           {currencies.map(c => (
                             <SelectItem key={c} value={c}>{c}</SelectItem>
                           ))}
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </CardContent>
        </Card>
      
      <Alert className="max-w-xl mx-auto my-8 bg-transparent border-dashed justify-center">
        <Info className="h-4 w-4" />
        <AlertDescription>
            Adding your net worth helps us create more personalized analysis.
        </AlertDescription>
      </Alert>

      <div className="flex justify-between items-center w-full max-w-2xl mx-auto">
        <Button variant="ghost" onClick={onBack}>Back</Button>
        <Button onClick={onNext}>Next</Button>
      </div>
    </div>
  );
}

    