"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { wealthWisdomSchema, type WealthWisdomForm, type RecommendationResult } from '@/lib/types';
import { getRecommendations } from '@/lib/actions';
import { Stepper } from '@/components/stepper';
import { IntroductionStep } from '@/components/introduction-step';
import { UserProfileStep } from '@/components/user-profile-step';
import { RiskAssessmentStep } from '@/components/risk-assessment-step';
import { PortfolioStep } from '@/components/portfolio-step';
import { ResultsDisplay } from '@/components/results-display';
import { Card, CardContent } from '@/components/ui/card';
import { Form } from '@/components/ui/form';
import { Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

type Step = 'introduction' | 'profile' | 'risk' | 'portfolio' | 'results';

const steps = [
  { id: 'profile', name: 'Your Profile' },
  { id: 'risk', name: 'Risk Appetite' },
  { id: 'portfolio', name: 'Your Portfolio' },
];

export function WealthAdvisor() {
  const [currentStep, setCurrentStep] = useState<Step>('introduction');
  const [results, setResults] = useState<RecommendationResult | null>(null);
  const [formData, setFormData] = useState<WealthWisdomForm | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<WealthWisdomForm>({
    resolver: zodResolver(wealthWisdomSchema),
    mode: 'onChange',
    defaultValues: {
      age: 25,
      incomeType: 'Annual',
      income: 500000,
      investmentGoal: undefined,
      riskTolerance: 3,
      comfortWithMarketFluctuations: 3,
      mutualFunds: 0,
      sips: 0,
      fds: 0,
    },
  });

  const processForm = (data: WealthWisdomForm) => {
    startTransition(async () => {
      const processedData = {
        ...data,
        annualIncome: data.incomeType === 'Monthly' ? data.income * 12 : data.income,
      };
      setFormData(processedData);
      const result = await getRecommendations(processedData);
      if (result.success && result.data) {
        setResults(result.data);
        setCurrentStep('results');
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error || "An unknown error occurred.",
        });
      }
    });
  };

  const nextStep = async () => {
    let fieldsToValidate: (keyof WealthWisdomForm)[] = [];
    if (currentStep === 'profile') fieldsToValidate = ['age', 'income', 'investmentGoal', 'incomeType'];
    if (currentStep === 'risk') fieldsToValidate = ['riskTolerance', 'comfortWithMarketFluctuations'];

    const isValid = await form.trigger(fieldsToValidate);
    if (!isValid) return;

    if (currentStep === 'profile') setCurrentStep('risk');
    else if (currentStep === 'risk') setCurrentStep('portfolio');
  };

  const prevStep = () => {
    if (currentStep === 'portfolio') setCurrentStep('risk');
    else if (currentStep === 'risk') setCurrentStep('profile');
  };

  const restart = () => {
    form.reset();
    setResults(null);
    setFormData(null);
    setCurrentStep('introduction');
  };

  const stepIndex = steps.findIndex(s => s.id === currentStep);

  return (
    <Card className="w-full max-w-4xl shadow-xl border-none">
      <CardContent className="p-2 sm:p-6 min-h-[550px] flex flex-col justify-center">
        {isPending && currentStep !== 'results' ? (
          <div className="flex flex-col items-center justify-center text-center gap-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <h2 className="text-xl font-semibold">Generating Your Plan...</h2>
            <p className="text-muted-foreground">Our AI advisors are crafting your personalized strategy.</p>
          </div>
        ) : (
          <>
            {currentStep === 'introduction' && <IntroductionStep onNext={() => setCurrentStep('profile')} />}
            {currentStep === 'results' && results && formData && <ResultsDisplay results={results} formData={formData} onRestart={restart} />}
            {['profile', 'risk', 'portfolio'].includes(currentStep) && (
              <div className="w-full">
                <Stepper steps={steps} currentStep={stepIndex} />
                <div className="mt-8">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(processForm)}>
                      {currentStep === 'profile' && <UserProfileStep form={form} onNext={nextStep} />}
                      {currentStep === 'risk' && <RiskAssessmentStep form={form} onBack={prevStep} onNext={nextStep} />}
                      {currentStep === 'portfolio' && <PortfolioStep form={form} onBack={prevStep} isSubmitting={isPending} />}
                    </form>
                  </Form>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
