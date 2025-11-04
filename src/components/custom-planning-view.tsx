
"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getCustomPlan } from "@/lib/actions";
import { CustomPlanInputSchema, type CustomPlanInput, type CustomPlanOutput } from "@/lib/types";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Loader2, Target, PiggyBank, Briefcase, Info, BadgeCheck, ListOrdered } from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { Slider } from "./ui/slider";

interface CustomPlanningViewProps {
  riskTolerance: number;
}

export function CustomPlanningView({ riskTolerance }: CustomPlanningViewProps) {
  const [plan, setPlan] = useState<CustomPlanOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<CustomPlanInput>({
    resolver: zodResolver(CustomPlanInputSchema),
    defaultValues: {
      goal: "",
      targetAmount: '' as unknown as number, // Fix: Initialize as empty string
      timeline: '' as unknown as number, // Fix: Initialize as empty string
      riskTolerance: riskTolerance || 3,
    },
  });

  const onSubmit = async (data: CustomPlanInput) => {
    setLoading(true);
    setError(null);
    setPlan(null);

    const result = await getCustomPlan(data);
    if (result.success && result.data) {
      setPlan(result.data);
    } else {
      setError(result.error || "Failed to generate a custom plan.");
    }
    setLoading(false);
  };

  const riskLabels: { [key: number]: string } = {
    1: 'Very Cautious',
    2: 'Cautious',
    3: 'Balanced',
    4: 'Growth-Oriented',
    5: 'Aggressive',
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="space-y-6">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      );
    }

    if (error) {
      return (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      );
    }

    if (plan) {
      return (
        <div className="space-y-6 animate-fade-in">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Target className="h-6 w-6 text-primary" /> Your Plan for: {form.getValues('goal')}</CardTitle>
              <CardDescription>A tailored strategy to help you reach your financial target.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="text-center p-6 bg-secondary rounded-lg">
                    <p className="text-sm text-muted-foreground">Required Monthly Investment</p>
                    <p className="text-4xl font-bold text-primary">
                        {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(plan.monthlyInvestment)}
                    </p>
                </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Briefcase className="h-5 w-5 text-primary" /> Asset Allocation</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                    {plan.assetAllocation.map(alloc => (
                        <div key={alloc.category}>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="font-medium">{alloc.category}</span>
                            <span className="text-muted-foreground">{alloc.percentage}%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2.5">
                            <div className="bg-primary h-2.5 rounded-full" style={{ width: `${alloc.percentage}%` }}></div>
                        </div>
                        </div>
                    ))}
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><ListOrdered className="h-5 w-5 text-primary" /> Actionable Steps</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                    {plan.actionableSteps.map((step, index) => (
                        <li key={index} className="flex items-start gap-3">
                        <BadgeCheck className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{step}</span>
                        </li>
                    ))}
                    </ul>
                </CardContent>
            </Card>
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Important Considerations</AlertTitle>
            <AlertDescription>{plan.importantConsiderations}</AlertDescription>
          </Alert>
        </div>
      );
    }

    return (
      <Card>
        <CardHeader>
            <CardTitle>Create a Custom Financial Plan</CardTitle>
            <CardDescription>Tell us about your goal, and our AI will build a tailored investment strategy for you.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="goal"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>What is your financial goal?</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., Down payment for a house, Dream wedding" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                         <FormField
                            control={form.control}
                            name="targetAmount"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>How much do you need to save?</FormLabel>
                                    <FormControl>
                                        <div className="relative">
                                            <span className="absolute inset-y-0 left-3 flex items-center text-muted-foreground text-sm">$</span>
                                            <Input type="number" placeholder="e.g., 50000" {...field} className="pl-7" />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="timeline"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>How many years to save?</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="e.g., 5" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                     <FormField
                        control={form.control}
                        name="riskTolerance"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Risk Tolerance for this Goal: <span className="font-bold text-primary">{riskLabels[field.value]}</span>
                                </FormLabel>
                                <FormControl>
                                    <Slider
                                        min={1}
                                        max={5}
                                        step={1}
                                        defaultValue={[field.value]}
                                        onValueChange={(value) => field.onChange(value[0])}
                                    />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    <Button type="submit" disabled={loading} className="w-full">
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        Generate Custom Plan
                    </Button>
                </form>
            </Form>
        </CardContent>
      </Card>
    );
  };

  return (
      <div>
        {renderContent()}
      </div>
  );
}
