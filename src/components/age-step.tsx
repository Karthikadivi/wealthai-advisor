
"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { WealthWisdomForm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CalendarIcon, Info } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface AgeStepProps {
  form: UseFormReturn<WealthWisdomForm>;
  onBack: () => void;
  onNext: () => void;
}

export function AgeStep({ form, onBack, onNext }: AgeStepProps) {
  const ages = Array.from({ length: 83 }, (_, i) => 18 + i); // Ages from 18 to 100

  return (
    <div className="w-full max-w-sm mx-auto">
      <Card>
        <CardContent className="p-6 flex items-center gap-4">
          <div className="p-3 bg-secondary rounded-full">
            <CalendarIcon className="h-6 w-6 text-primary" />
          </div>
          <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
              <FormItem className="flex-grow">
                <FormLabel>Select age</FormLabel>
                <Select onValueChange={(value) => field.onChange(parseInt(value, 10))} defaultValue={field.value?.toString()}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your age" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {ages.map(age => (
                      <SelectItem key={age} value={age.toString()}>{age}</SelectItem>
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
            Your age is used in risk assessment, estate planning, and retirement modeling.
        </AlertDescription>
      </Alert>

      <div className="flex justify-between items-center w-full max-w-2xl mx-auto">
        <Button variant="ghost" onClick={onBack}>Back</Button>
        <Button onClick={onNext}>Next</Button>
      </div>
    </div>
  );
}

    