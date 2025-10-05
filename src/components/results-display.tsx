"use client";

import type { RecommendationResult, WealthWisdomForm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AllocationPieChart, ForecastBarChart } from '@/components/charts';
import { ArrowLeft, Download, FileText } from 'lucide-react';
import { ChatBox } from './chat-box';

interface ResultsDisplayProps {
  results: RecommendationResult;
  formData: WealthWisdomForm;
  onRestart: () => void;
}

export function ResultsDisplay({ results, formData, onRestart }: ResultsDisplayProps) {
  const { assetAllocation, returnForecasts, taxSavings, explanations } = results;

  return (
    <div className="w-full space-y-6 animate-fade-in">
      <div className="text-center">
        <h2 className="text-3xl font-bold font-headline">Your Personalized Investment Plan</h2>
        <p className="text-muted-foreground mt-2">Crafted by our AI advisors to help you reach your financial goals.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recommended Asset Allocation</CardTitle>
            <CardDescription>A balanced portfolio to match your risk profile and goals.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <AllocationPieChart data={assetAllocation} />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Projected Tax Savings</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold text-accent">
                        ₹{taxSavings.toLocaleString('en-IN')}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Estimated annual savings with suggested strategies.
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Download Report</CardTitle>
                </CardHeader>
                <CardContent>
                    <Button className="w-full" variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Return Forecasts</CardTitle>
          <CardDescription>Projected returns based on Monte Carlo simulations.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ForecastBarChart data={returnForecasts} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            AI Advisor's Explanation
          </CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>{explanations}</p>
        </CardContent>
      </Card>
      
      <ChatBox results={results} formData={formData} />

      <div className="text-center pt-6">
        <Button onClick={onRestart} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Start Over
        </Button>
      </div>
    </div>
  );
}
