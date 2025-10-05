
"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { WealthWisdomForm } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Globe, Info } from 'lucide-react';
import { Alert, AlertDescription } from "@/components/ui/alert";
import { FormField, FormMessage, FormControl, FormItem } from '@/components/ui/form';
import { Input } from '@/components/ui/input';

interface CountrySelectionStepProps {
    form: UseFormReturn<WealthWisdomForm>;
    onBack: () => void;
    onNext: () => void;
}

const USIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
        <path d="M14.23 19.33a8.03 8.03 0 0 0-4.46-4.46" />
        <path d="M10.15 10.15a8.03 8.03 0 0 0-4.48 4.48" />
        <path d="M19.33 14.23a8.03 8.03 0 0 0-4.46-4.46" />
        <path d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10z" />
        <path d="M12 12H2" />
        <path d="M12 12v10" />
        <path d="M12 12L4.67 4.67" />
    </svg>
)

const CanadaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
        <path d="M14.23 19.33a8.03 8.03 0 0 0-4.46-4.46" />
        <path d="M10.15 10.15a8.03 8.03 0 0 0-4.48 4.48" />
        <path d="M19.33 14.23a8.03 8.03 0 0 0-4.46-4.46" />
        <path d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10z" />
        <path d="M3.5 9h17" />
        <path d="M3.5 15h17" />
    </svg>
)


const countries = [
  { id: 'United States', text: 'United States', icon: USIcon },
  { id: 'Canada', text: 'Canada', icon: CanadaIcon },
  { id: 'Other', text: 'Other', icon: Globe },
];

export function CountrySelectionStep({ form, onBack, onNext }: CountrySelectionStepProps) {
  const countrySelection = form.watch('country');

  const handleSelect = (countryId: string) => {
    if (countryId === 'Other') {
       form.setValue('country', '', { shouldValidate: true });
    } else {
       form.setValue('country', countryId, { shouldValidate: true });
    }
  };

  const isOtherSelected = !['United States', 'Canada'].includes(countrySelection || '');

  return (
    <div className="w-full">
      <div className="flex justify-center gap-4 mb-8">
        {countries.map((country) => (
          <Card
            key={country.id}
            className={cn(
              'cursor-pointer transition-all hover:shadow-md hover:border-primary w-48 h-36',
              country.id === 'Other' ? isOtherSelected && 'border-primary ring-2 ring-primary' : countrySelection === country.id && 'border-primary ring-2 ring-primary'
            )}
            onClick={() => handleSelect(country.id)}
          >
            <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-4 h-full">
              <div className={cn("flex items-center justify-center h-12 w-12 rounded-full bg-secondary text-primary", country.id === 'Other' ? isOtherSelected && "bg-primary/20" : countrySelection === country.id && "bg-primary/20")}>
                <country.icon />
              </div>
              <p className="text-sm font-medium">{country.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
       <FormField
          control={form.control}
          name="country"
          render={({ field }) => (
            <FormItem className="max-w-sm mx-auto">
              {isOtherSelected && (
                 <FormControl>
                  <Input placeholder="Enter your country" {...field} className="text-center" />
                </FormControl>
              )}
             <FormMessage className="text-center" />
            </FormItem>
          )}
        />


      <Alert className="max-w-xl mx-auto my-8 bg-transparent border-dashed justify-center">
        <Info className="h-4 w-4" />
        <AlertDescription>
          The country you reside in affects your currency preference and securities we suggest.
        </AlertDescription>
      </Alert>

      <div className="flex justify-between items-center w-full max-w-2xl mx-auto">
        <Button variant="ghost" onClick={onBack}>Back</Button>
        <Button onClick={onNext}>Next</Button>
      </div>
    </div>
  );
}
