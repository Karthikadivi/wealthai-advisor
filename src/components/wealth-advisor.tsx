
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Stepper } from '@/components/stepper';
import { IntroductionStep } from '@/components/introduction-step';
import { UserProfileStep } from '@/components/user-profile-step';
import { RiskAssessmentStep } from '@/components/risk-assessment-step';
import { PortfolioStep } from '@/components/portfolio-step';
import { ResultsDisplay } from '@/components/results-display';
import { getRecommendations } from '@/lib/actions';
import { wealthWisdomSchema, type WealthWisdomForm, type RecommendationResult } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form } from '@/components/ui/form';
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RetirementPlanner } from '@/components/retirement-planner';
import { ExploreTab } from '@/components/explore-tab';

const steps = [
  { id: '01', name: 'User Profile' },
  { id: '02', name: 'Risk Appetite' },
  { id: '03', name: 'Current Portfolio' },
  { id: '04', name: 'Get Plan' },
];

export function WealthAdvisor() {
  const [currentStep, setCurrentStep] = useState(0);
  const [results, setResults] = useState<RecommendationResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<WealthWisdomForm>({
    resolver: zodResolver(wealthWisdomSchema),
    defaultValues: {
      age: undefined,
      income: undefined,
      incomeType: 'Annual',
      investmentGoal: undefined,
      riskTolerance: 3,
      comfortWithMarketFluctuations: 3,
      mutualFunds: undefined,
      sips: undefined,
      fds: undefined
    },
  });

  const handleNext = async () => {
    let fieldsToValidate: (keyof WealthWisdomForm)[] = [];
    if (currentStep === 1) fieldsToValidate = ['age', 'income', 'investmentGoal'];
    if (currentStep === 2) fieldsToValidate = ['riskTolerance', 'comfortWithMarketFluctuations'];
    
    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => setCurrentStep(prev => prev - 1);

  const onSubmit = async (data: WealthWisdomForm) => {
    setIsSubmitting(true);
    const result = await getRecommendations(data);
    if (result.success) {
      setResults(result.data);
      setCurrentStep(4); // Move to a state where results are shown
    } else {
       toast({
        variant: "destructive",
        title: "Error Generating Plan",
        description: result.error || "There was a problem generating your investment plan.",
      });
    }
    setIsSubmitting(false);
  };
  
  const onRestart = () => {
    setCurrentStep(0);
    setResults(null);
    form.reset();
  }

  const renderPlanGenerator = () => {
    if (currentStep === 0) {
        return (
            <Card className="w-full max-w-4xl mx-auto">
                <CardContent className="pt-6">
                    <IntroductionStep onNext={() => setCurrentStep(1)} />
                </CardContent>
            </Card>
        )
    }

    const getStepTitle = () => {
        if (currentStep === 0) return "Welcome to WealthAI Advisor";
        return steps[currentStep-1]?.name;
    }

    const getStepDescription = () => {
        if(currentStep === 1) return "Tell us about yourself to get started.";
        if(currentStep === 2) return "Help us understand your comfort with investment risks.";
        if(currentStep === 3) return "Let us know about your existing investments.";
        return ""
    }

    const renderStepContent = () => {
         switch (currentStep) {
            case 1:
                return <UserProfileStep form={form} onNext={handleNext} />;
            case 2:
                return <RiskAssessmentStep form={form} onNext={handleNext} onBack={handleBack} />;
            case 3:
                return <PortfolioStep form={form} onBack={handleBack} isSubmitting={isSubmitting}/>;
            default:
                return null;
        }
    }

    return (
        <Card className="w-full max-w-4xl mx-auto">
            <CardHeader>
                {currentStep > 0 && (
                <div className="mb-8">
                    <Stepper steps={steps} currentStep={currentStep -1} />
                </div>
                )}
                <CardTitle>{getStepTitle()}</CardTitle>
                <CardDescription>{getStepDescription()}</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        {renderStepContent()}
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
  }
  

  if (results) {
    return (
      <Tabs defaultValue="track" className="w-full">
         <div className="flex justify-center mb-6">
            <TabsList>
              <TabsTrigger value="track">Track</TabsTrigger>
              <TabsTrigger value="plan">Plan</TabsTrigger>
              <TabsTrigger value="improve">Improve</TabsTrigger>
              <TabsTrigger value="explore">Explore</TabsTrigger>
            </TabsList>
          </div>

        <TabsContent value="track">
            <ResultsDisplay results={results} formData={form.getValues()} onRestart={onRestart}/>
        </TabsContent>
        <TabsContent value="plan">
            <RetirementPlanner />
        </TabsContent>
        <TabsContent value="improve">
            <div className="flex items-center justify-center h-96 bg-background rounded-lg">
                <p className="text-muted-foreground">Portfolio Improvement feature coming soon!</p>
            </div>
        </TabsContent>
        <TabsContent value="explore">
            <ExploreTab />
        </TabsContent>
      </Tabs>
    )
  }

  if (isSubmitting) {
      return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="w-full space-y-6">
                <div className="text-center">
                    <h2 className="text-3xl font-bold font-headline">Crafting Your Personalized Plan...</h2>
                    <p className="text-muted-foreground mt-2">Our AI advisors are analyzing your profile to build the best strategy.</p>
                </div>
                <Skeleton className="h-[400px] w-full" />
                <Skeleton className="h-[300px] w-full" />
            </div>
        </div>
      )
  }

  return renderPlanGenerator();
}
