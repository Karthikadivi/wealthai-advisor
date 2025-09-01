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
      <h2 className="text-3xl sm:text-4xl font-bold font-headline mb-4">
        Welcome to Your Financial Future
      </h2>
      <p className="max-w-2xl text-muted-foreground mb-8 text-base sm:text-lg">
        Get personalized, AI-powered investment strategies to help you achieve your goals. Let's build your wealth wisdom together.
      </p>

      <Button onClick={onNext} size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
        Start Planning <ArrowRight className="ml-2 h-5 w-5" />
      </Button>

      <Alert className="max-w-md mt-12 text-left">
        <Info className="h-4 w-4" />
        <AlertTitle>Disclaimer</AlertTitle>
        <AlertDescription>
          This tool is for educational purposes only and does not constitute financial advice. Please consult with a qualified financial advisor before making any investment decisions.
        </AlertDescription>
      </Alert>
    </div>
  );
}
