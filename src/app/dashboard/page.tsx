
"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Milestone, Search, Bell, HelpCircle, User, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Stepper } from '@/components/stepper';
import { IntroductionStep } from '@/components/introduction-step';
import { GoalSelectionStep } from '@/components/goal-selection-step';
import { CountrySelectionStep } from '@/components/country-selection-step';
import { AgeStep } from '@/components/age-step';
import { NameStep } from '@/components/name-step';
import { IncomeStep } from '@/components/income-step';
import { NetWorthStep } from '@/components/net-worth-step';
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
import { PlanningTab } from '@/components/planning-tab';
import { ExploreTab } from '@/components/explore-tab';

const steps = [
  { id: '01', name: 'Goals' },
  { id: '02', name: 'Country' },
  { id: '03', name: 'Age' },
  { id: '04', name: 'Name' },
  { id: '05', name: 'Income' },
  { id: '06', name: 'Risk Appetite' },
  { id: '07', name: 'Net Worth' },
  { id: '08', name: 'Current Portfolio' },
];

const Header = () => {
  return (
     <header className="flex items-center justify-between p-4 border-b bg-background">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Milestone className="h-8 w-8 text-primary" />
            <span className="font-bold text-lg">WealthAI Advisor</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Lock className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <HelpCircle className="h-5 w-5" />
          </Button>
          <Avatar className="h-8 w-8">
             <AvatarFallback><User size={20}/></AvatarFallback>
          </Avatar>
        </div>
      </header>
  )
}


export default function DashboardPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [results, setResults] = useState<Partial<RecommendationResult> | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState('');
  const { toast } = useToast();

  const form = useForm<WealthWisdomForm>({
    resolver: zodResolver(wealthWisdomSchema),
    defaultValues: {
      age: undefined,
      income: '' as unknown as number,
      currency: "USD",
      riskTolerance: undefined,
      comfortWithMarketFluctuations: 3,
      mutualFunds: 0,
      sips: 0,
      fds: 0,
      goals: [],
      country: "United States",
      firstName: "",
      netWorth: undefined,
      portfolioStatus: "beginner",
    },
  });

  const handleNext = async () => {
    let fieldsToValidate: (keyof WealthWisdomForm)[] = [];
    if (currentStep === 1) fieldsToValidate = ['goals'];
    if (currentStep === 2) fieldsToValidate = ['country'];
    if (currentStep === 3) fieldsToValidate = ['age'];
    if (currentStep === 4) fieldsToValidate = ['firstName'];
    if (currentStep === 5) fieldsToValidate = ['income', 'currency'];
    if (currentStep === 6) fieldsToValidate = ['riskTolerance'];
    if (currentStep === 7) fieldsToValidate = ['netWorth'];
    
    if(currentStep === 0) {
      setCurrentStep(prev => prev + 1);
      return;
    }

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => setCurrentStep(prev => prev - 1);

  const onSubmit = async (data: WealthWisdomForm) => {
    setIsSubmitting(true);
    setSubmissionStatus('Generating recommendations...');
    
    const response = await getRecommendations(data);
    const reader = response.getReader();
    const decoder = new TextDecoder();

    let buffer = '';
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n\n');
      buffer = lines.pop() || ''; // Keep the last partial line

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const json = JSON.parse(line.substring(6));
            const { key, data: chunkData } = json;

            if (key === 'recommendations') {
              setResults(prev => ({...prev, ...chunkData}));
              setSubmissionStatus('Explaining the strategy...');
            }
            if (key === 'explanation') {
              setResults(prev => ({...prev, ...chunkData}));
              setSubmissionStatus('Finalizing your plan...');
            }
            if(key === 'error') {
              toast({
                  variant: "destructive",
                  title: "Error Generating Plan",
                  description: chunkData.error || "There was a problem generating your investment plan.",
              });
              setIsSubmitting(false);
              return;
            }
          } catch (e) {
            console.error('Failed to parse stream chunk', e);
          }
        }
      }
    }

    setSubmissionStatus('Your plan is ready!');
    setTimeout(() => {
        setIsSubmitting(false);
    }, 1000);
  };
  
  const onRestart = () => {
    setCurrentStep(0);
    setResults(null);
    form.reset();
  }

  const renderPlanGenerator = () => {
    if (currentStep === 0) {
        return (
            <div className="w-full max-w-4xl mx-auto flex items-center justify-center h-full">
                <IntroductionStep onNext={() => setCurrentStep(1)} />
            </div>
        )
    }

    const getStepTitle = () => {
        if (currentStep === 0) return "Welcome to WealthAI Advisor";
        if (currentStep === 1) return "What would you like to get out of WealthAI Advisor?";
        if (currentStep === 2) return "What is your country of residence?";
        if (currentStep === 3) return "What is your current age?";
        if (currentStep === 4) return "What is your first name?";
        if (currentStep === 5) return "What is your estimated household income?";
        if (currentStep === 6) return "What's your risk appetite?";
        if (currentStep === 7) return "What is your estimated total net worth?";
        if (currentStep === 8) return "Do you have an existing investment portfolio?";
        return "";
    }

    const getStepDescription = () => {
        if(currentStep === 1) return "Select all that apply";
        if(currentStep === 2) return "For tax purposes";
        if(currentStep === 3) return "Your age is used in risk assessment, estate planning, and retirement modeling.";
        if(currentStep === 4) return "We would like to properly address you throughout your journey with us.";
        if(currentStep === 5) return "For tax purposes";
        if(currentStep === 6) return "Help us understand your comfort with investment risks.";
        if (currentStep === 7) return "Includes retirement accounts, home equity, mortgage, cash, investments, crypto, stock options, student loans, etc.";
        if (currentStep === 8) return "Let us know about your existing investments.";
        return ""
    }

    const renderStepContent = () => {
         switch (currentStep) {
            case 1:
                return <GoalSelectionStep form={form} onNext={handleNext} />;
            case 2:
                return <CountrySelectionStep form={form} onNext={handleNext} onBack={handleBack} />;
            case 3:
                return <AgeStep form={form} onNext={handleNext} onBack={handleBack} />;
            case 4:
                return <NameStep form={form} onNext={handleNext} onBack={handleBack} />;
            case 5:
                return <IncomeStep form={form} onNext={handleNext} onBack={handleBack} />;
            case 6:
                return <RiskAssessmentStep form={form} onNext={handleNext} onBack={handleBack} />;
            case 7:
                return <NetWorthStep form={form} onNext={handleNext} onBack={handleBack} />;
            case 8:
                return <PortfolioStep form={form} onBack={handleBack} isSubmitting={isSubmitting}/>;
            default:
                return null;
        }
    }

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center h-full px-4">
             {currentStep > 0 && (
              <div className="w-full max-w-2xl mb-8">
                  <Stepper steps={steps} currentStep={currentStep -1} />
              </div>
            )}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold">{getStepTitle()}</h2>
              <p className="text-muted-foreground">{getStepDescription()}</p>
            </div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
                    {renderStepContent()}
                </form>
            </Form>
        </div>
    );
  }

  const renderDashboard = () => {
    if (isSubmitting) {
      return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="w-full space-y-6">
                <div className="text-center">
                    <h2 className="text-3xl font-bold font-headline">Crafting Your Personalized Plan...</h2>
                    <p className="text-muted-foreground mt-2">{submissionStatus}</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {results?.recommendedSchemes ? <Card><CardHeader><CardTitle>Recommended Portfolio</CardTitle></CardHeader><CardContent><Skeleton className="h-[200px]" /></CardContent></Card> : <Skeleton className="h-[300px] w-full" />}
                  {results?.returnForecasts ? <Card><CardHeader><CardTitle>Return Forecasts</CardTitle></CardHeader><CardContent><Skeleton className="h-[200px]" /></CardContent></Card> : <Skeleton className="h-[300px] w-full" />}
                </div>
                {results?.rationale ? <Card><CardHeader><CardTitle>AI Rationale</CardTitle></CardHeader><CardContent><Skeleton className="h-[100px]" /></CardContent></Card> : <Skeleton className="h-[150px] w-full" />}
            </div>
        </div>
      )
    }

    if (results && results.recommendedSchemes && results.rationale) {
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
              <ResultsDisplay results={results as RecommendationResult} formData={form.getValues()} onRestart={onRestart}/>
          </TabsContent>
          <TabsContent value="plan">
              <PlanningTab formData={form.getValues()} />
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

    return renderPlanGenerator();
  }

  return (
      <div className="flex flex-col bg-background min-h-screen">
          <Header />
          <main className="flex-1 p-6 bg-secondary/40 flex items-center justify-center">
            {renderDashboard()}
          </main>
      </div>
  );
}
