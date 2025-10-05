
"use client";

import { Button } from '@/components/ui/button';
import { ArrowRight, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface IntroductionStepProps {
  onNext: () => void;
}

export function IntroductionStep({ onNext }: IntroductionStepProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-4 h-full animate-fade-in">
      <div className="max-w-lg">
        <h2 className="text-3xl sm:text-4xl font-bold font-headline mb-4">
          Welcome to your new investment co-pilot
        </h2>
        <p className="max-w-2xl text-muted-foreground mb-8 text-base sm:text-lg">
          Let's get you started. We'll ask a few questions to understand your portfolio and goals.
        </p>

        <Button onClick={onNext} size="lg" className="bg-primary hover:bg-primary/90">
          Continue
        </Button>
      </div>
    </div>
  );
}
