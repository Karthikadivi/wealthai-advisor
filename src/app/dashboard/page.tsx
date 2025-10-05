
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Milestone, Search, Bell, HelpCircle, Menu, User, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Sidebar, SidebarProvider, useSidebar } from '@/components/ui/sidebar';
import { Stepper } from '@/components/stepper';
import { IntroductionStep } from '@/components/introduction-step';
import { GoalSelectionStep } from '@/components/goal-selection-step';
import { CountrySelectionStep } from '@/components/country-selection-step';
import { AgeStep } from '@/components/age-step';
import { NameStep } from '@/components/name-step';
import { IncomeStep } from '@/components/income-step';
import { NetWorthStep } from '@/components/net-worth-step';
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
import { SidebarContent } from '@/components/sidebar-content';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const steps = [
  { id: '01', name: 'Goals' },
  { id: '02', name: 'Country' },
  { id: '03', name: 'Age' },
  { id: '04', name: 'Name' },
  { id: '05', name: 'Risk Appetite' },
  { id: '06', name: 'Income' },
  { id: '07', name: 'Net Worth' },
  { id: '08', name: 'Investment Goal' },
  { id: '09', name: 'Current Portfolio' },
];

const Header = () => {
  const { isOpen, setIsOpen } = useSidebar();
  return (
     <header className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-4">
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0">
                <SidebarContent />
              </SheetContent>
            </Sheet>
          </div>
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
      riskTolerance: undefined,
      comfortWithMarketFluctuations: 3,
      mutualFunds: 0,
      sips: 0,
      fds: 0,
      goals: [],
      country: "United States",
      firstName: "",
      netWorth: undefined,
      currency: "USD",
    },
  });

  const handleNext = async () => {
    let fieldsToValidate: (keyof WealthWisdomForm)[] = [];
    if (currentStep === 1) fieldsToValidate = ['goals'];
    if (currentStep === 2) fieldsToValidate = ['country'];
    if (currentStep === 3) fieldsToValidate = ['age'];
    if (currentStep === 4) fieldsToValidate = ['firstName'];
    if (currentStep === 5) fieldsToValidate = ['riskTolerance'];
    if (currentStep === 6) fieldsToValidate = ['income', 'incomeType', 'currency'];
    if (currentStep === 7) fieldsToValidate = ['netWorth'];
    if (currentStep === 8) fieldsToValidate = ['investmentGoal'];
    
    // For step 0, there is no validation, just go to next.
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
    const result = await getRecommendations(data);
    if (result.success) {
      setResults(result.data);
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
        if (currentStep === 5) return "What's your risk appetite?";
        if (currentStep === 6) return "What is your estimated household income?";
        if (currentStep === 7) return "What is your estimated total net worth?";
        if (currentStep === 8) return "What is your primary investment goal?";
        if (currentStep === 9) return "What's your current portfolio?";
        return "";
    }

    const getStepDescription = () => {
        if(currentStep === 1) return "Select all that apply";
        if(currentStep === 2) return "For tax purposes";
        if(currentStep === 3) return "Your age is used in risk assessment, estate planning, and retirement modeling.";
        if(currentStep === 4) return "We would like to properly address you throughout your journey with us.";
        if(currentStep === 5) return "Help us understand your comfort with investment risks.";
        if(currentStep === 6) return "For tax purposes";
        if (currentStep === 7) return "Includes retirement accounts, home equity, mortgage, cash, investments, crypto, stock options, student loans, etc.";
        if(currentStep === 8) return "Tell us about yourself to get started.";
        if(currentStep === 9) return "Let us know about your existing investments.";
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
                return <RiskAssessmentStep form={form} onNext={handleNext} onBack={handleBack} />;
            case 6:
                return <IncomeStep form={form} onNext={handleNext} onBack={handleBack} />;
            case 7:
                return <NetWorthStep form={form} onNext={handleNext} onBack={handleBack} />;
            case 8:
                return <UserProfileStep form={form} onNext={handleNext} onBack={handleBack} />;
            case 9:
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
                    <p className="text-muted-foreground mt-2">Our AI advisors are analyzing your profile to build the best strategy.</p>
                </div>
                <Skeleton className="h-[400px] w-full" />
                <Skeleton className="h-[300px] w-full" />
            </div>
        </div>
      )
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

    return renderPlanGenerator();
  }

  return (
    <SidebarProvider>
      <div className="flex bg-background min-h-screen">
        <Sidebar>
          <SidebarContent />
        </Sidebar>
        
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 p-6 bg-secondary/40 flex items-center justify-center">
            {renderDashboard()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
