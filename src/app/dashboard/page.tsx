
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Milestone, Search, Bell, HelpCircle, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Sidebar, SidebarProvider, useSidebar } from '@/components/ui/sidebar';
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
import { SidebarContent } from '@/components/sidebar-content';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const steps = [
  { id: '01', name: 'User Profile' },
  { id: '02', name: 'Risk Appetite' },
  { id: '03', name: 'Current Portfolio' },
  { id: '04', name: 'Get Plan' },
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
          <Milestone className="h-8 w-8 text-primary hidden sm:block" />
          <h1 className="text-xl font-bold">WealthAI Advisor</h1>
        </div>
        
        <div className="flex-1 max-w-md hidden lg:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search FAQs, securities, or ask AI..." className="pl-9" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <HelpCircle className="h-5 w-5" />
          </Button>
          <Avatar>
            <AvatarFallback>K</AvatarFallback>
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
            <div className="w-full max-w-4xl mx-auto flex items-center justify-center h-[80vh]">
                <IntroductionStep onNext={() => setCurrentStep(1)} />
            </div>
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
