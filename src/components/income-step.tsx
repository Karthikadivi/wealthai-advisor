
"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { WealthWisdomForm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DollarSign, Info, Radio } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Input } from './ui/input';

interface IncomeStepProps {
  form: UseFormReturn<WealthWisdomForm>;
  onBack: () => void;
  onNext: () => void;
}

const currencies = ["USD", "EUR", "GBP", "JPY", "CAD", "AUD", "INR"];


export function IncomeStep({ form, onBack, onNext }: IncomeStepProps) {

  return (
    <div className="w-full max-w-lg mx-auto">
        <Card>
            <CardContent className="p-6 flex flex-col sm:flex-row items-start gap-4">
                 <FormField
                    control={form.control}
                    name="income"
                    render={({ field }) => (
                    <FormItem className="flex-grow w-full">
                        <FormLabel>Yearly income</FormLabel>
                         <div className="relative">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                <DollarSign className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="For tax purposes" 
                                  {...field} 
                                  className="pl-10"
                                  onChange={e => field.onChange(e.target.value === '' ? '' : Number(e.target.value))}
                                />
                            </FormControl>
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
                        <FormLabel>Currency</FormLabel>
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

      <div className="flex justify-between items-center w-full max-w-2xl mx-auto pt-8">
        <Button variant="ghost" onClick={onBack}>Back</Button>
        <Button onClick={onNext}>Next</Button>
      </div>
    </div>
  );
}
