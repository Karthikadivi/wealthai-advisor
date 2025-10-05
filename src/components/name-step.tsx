
"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { WealthWisdomForm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { User, Info } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface NameStepProps {
  form: UseFormReturn<WealthWisdomForm>;
  onBack: () => void;
  onNext: () => void;
}

export function NameStep({ form, onBack, onNext }: NameStepProps) {

  return (
    <div className="w-full max-w-sm mx-auto">
      <Card>
        <CardContent className="p-6 flex items-center gap-4">
          <div className="p-3 bg-secondary rounded-full">
            <User className="h-6 w-6 text-primary" />
          </div>
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem className="flex-grow">
                <FormLabel>Enter name*</FormLabel>
                 <FormControl>
                    <Input placeholder="Enter your first name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </CardContent>
      </Card>
      
      <Alert className="max-w-xl mx-auto my-8 bg-transparent border-dashed justify-center">
        <Info className="h-4 w-4" />
        <AlertDescription>
           We would like to properly address you throughout your journey with us.
        </AlertDescription>
      </Alert>

      <div className="flex justify-between items-center w-full max-w-2xl mx-auto">
        <Button variant="ghost" onClick={onBack}>Back</Button>
        <Button onClick={onNext}>Next</Button>
      </div>
    </div>
  );
}
