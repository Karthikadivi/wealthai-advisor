
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Info, HelpCircle, Loader2 } from 'lucide-react';
import { GenerateRetirementPlanInputSchema, type GenerateRetirementPlanOutput, type GenerateRetirementPlanInput } from '@/lib/types';
import { getRetirementPlan } from '@/lib/actions';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form';
import { Skeleton } from './ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface RetirementPlannerProps {
    age: number;
}

export function RetirementPlanner({ age }: RetirementPlannerProps) {
    const [plan, setPlan] = useState<GenerateRetirementPlanOutput | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const form = useForm<GenerateRetirementPlanInput>({
        resolver: zodResolver(GenerateRetirementPlanInputSchema),
        defaultValues: {
            currentAge: age,
            retirementAge: 67,
            lifeExpectancy: 95,
            socialSecurity: 0,
            pension: 0,
        },
    });

    const onSubmit = async (data: GenerateRetirementPlanInput) => {
        setLoading(true);
        setError(null);
        setPlan(null);
        const result = await getRetirementPlan(data);
        if (result.success && result.data) {
            setPlan(result.data);
        } else {
            setError(result.error || "Failed to generate retirement plan.");
        }
        setLoading(false);
    }

    const renderChart = () => {
        if(loading) {
            return <Skeleton className="h-[400px] w-full" />
        }
        if(error) {
             return (
                <div className="h-[400px] w-full flex items-center justify-center">
                    <Alert variant="destructive" className="w-full">
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                </div>
             )
        }
        if (plan) {
            return (
                 <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={plan.chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="year" tickLine={false} axisLine={false} />
                        <YAxis
                             tickFormatter={(value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact' }).format(value)}
                             axisLine={false}
                             tickLine={false}
                        />
                        <Tooltip
                            contentStyle={{
                                background: "hsl(var(--background))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: "var(--radius)",
                            }}
                            formatter={(value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)}
                        />
                        <Line type="monotone" dataKey="projectedValue" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="Projected Value" />
                    </LineChart>
                </ResponsiveContainer>
            )
        }
        return (
            <div className="h-[400px] w-full flex items-center justify-center bg-secondary/50 rounded-lg">
                <div className="text-center">
                    <p className="font-bold text-lg">Your Retirement Forecast</p>
                    <p className="text-muted-foreground">Adjust your scenario settings and generate a plan to see your projection.</p>
                </div>
            </div>
        )
    }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
        <Card className="col-span-1">
            <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Scenario settings</h3>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="currentAge"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Current age *</FormLabel>
                                    <FormControl><Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="retirementAge"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Retirement age *</FormLabel>
                                    <FormControl><Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="lifeExpectancy"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Life expectancy *</FormLabel>
                                    <FormControl><Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="socialSecurity"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Social security benefits *</FormLabel>
                                    <FormControl>
                                        <div className="relative">
                                            <span className="absolute inset-y-0 left-3 flex items-center text-muted-foreground text-sm">$</span>
                                            <Input type="number" {...field} className="pl-6 pr-12" onChange={e => field.onChange(parseInt(e.target.value))} />
                                            <span className="absolute inset-y-0 right-4 flex items-center text-muted-foreground text-sm">/yr</span>
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="pension"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Pension & other retirement income *</FormLabel>
                                     <FormControl>
                                        <div className="relative">
                                            <span className="absolute inset-y-0 left-3 flex items-center text-muted-foreground text-sm">$</span>
                                            <Input type="number" {...field} className="pl-6 pr-12" onChange={e => field.onChange(parseInt(e.target.value))} />
                                            <span className="absolute inset-y-0 right-4 flex items-center text-muted-foreground text-sm">/yr</span>
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button type="submit" disabled={loading} className="w-full">
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Generate My Retirement Plan
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
        <div className="lg:col-span-2">
             <div className="mb-6 min-h-[90px]">
                {loading && <Skeleton className="h-20 w-full" />}
                {plan && (
                    <div className="animate-fade-in">
                        <h2 className="text-xl font-bold">We ran 1,000 simulations of your future life in various market conditions.</h2>
                        <div className="flex items-center gap-2">
                           <p className="text-2xl font-bold text-primary">{plan.successProbability}% of them were successful</p>
                           <Info className="h-5 w-5 text-muted-foreground" />
                        </div>
                       <p className="text-muted-foreground">You have a {plan.successProbability}% chance of fully funding your retirement through {form.getValues('lifeExpectancy')} when using selected assumptions.</p>
                       <a href="#" className="text-sm text-primary hover:underline">Learn how it works &gt;</a>
                   </div>
                )}
            </div>
             <div className="h-[400px] w-full">
                {renderChart()}
            </div>
             <div className="absolute bottom-6 right-6">
                <Button variant="default" size="icon" className="rounded-full h-12 w-12 bg-primary">
                    <HelpCircle className="h-6 w-6" />
                </Button>
            </div>
        </div>
    </div>
  );
}
