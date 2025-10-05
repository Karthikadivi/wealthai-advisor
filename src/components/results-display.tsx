
"use client";

import type { RecommendationResult, WealthWisdomForm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AllocationPieChart, ForecastBarChart, RiskReturnScatterChart } from '@/components/charts';
import { ArrowLeft, Download, FileText, Briefcase, TrendingUp, ShieldCheck } from 'lucide-react';
import { ChatBox } from './chat-box';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from '@/components/ui/badge';

interface ResultsDisplayProps {
  results: RecommendationResult;
  formData: WealthWisdomForm;
  onRestart: () => void;
}

export function ResultsDisplay({ results, formData, onRestart }: ResultsDisplayProps) {
  const { recommendedSchemes, returnForecasts, taxOptimizationStrategy, rationale } = results;

  const riskVariant = (risk: 'Low' | 'Medium' | 'High') => {
    switch (risk) {
      case 'Low': return 'default';
      case 'Medium': return 'secondary';
      case 'High': return 'destructive';
      default: return 'outline';
    }
  }

  return (
    <div className="w-full space-y-6 animate-fade-in">
      <div className="text-center">
        <h2 className="text-3xl font-bold font-headline">Your Personalized Investment Plan</h2>
        <p className="text-muted-foreground mt-2">Crafted by our AI advisors to help you reach your financial goals.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-6 w-6 text-primary" />
              Recommended Portfolio
            </CardTitle>
            <CardDescription>A diversified portfolio of specific schemes tailored to your profile.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Scheme Name</TableHead>
                  <TableHead className="text-center">Allocation</TableHead>
                  <TableHead className="text-center">Risk</TableHead>
                  <TableHead className="text-right">Expected Return</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recommendedSchemes.map((scheme) => (
                  <TableRow key={scheme.name}>
                    <TableCell className="font-medium">{scheme.name} <span className="text-xs text-muted-foreground">({scheme.category})</span></TableCell>
                    <TableCell className="text-center font-bold">{scheme.allocation}%</TableCell>
                    <TableCell className="text-center">
                       <Badge variant={riskVariant(scheme.risk)}>{scheme.risk}</Badge>
                    </TableCell>
                    <TableCell className="text-right">{scheme.expectedReturn.toFixed(2)}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Risk vs. Return Analysis</CardTitle>
          <CardDescription>Visualizing the risk and expected return for each recommended scheme.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[350px]">
            <RiskReturnScatterChart data={recommendedSchemes} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle  className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            Return Forecasts
          </CardTitle>
          <CardDescription>Projected annual returns for the entire portfolio based on market simulations.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ForecastBarChart data={returnForecasts} />
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-accent" />
              Tax Optimization Strategy
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm dark:prose-invert max-w-none">
            <p>{taxOptimizationStrategy}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              AI Advisor's Rationale
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm dark:prose-invert max-w-none">
            <p>{rationale}</p>
          </CardContent>
        </Card>
      </div>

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
