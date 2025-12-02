
"use client";

import { useEffect, useState } from "react";
import { getNewsUpdates, getMarketForecast } from "@/lib/actions";
import { type FinancialNewsOutput, type ForecastMarketTrendsOutput, ForecastMarketTrendsInputSchema, type ForecastMarketTrendsInput } from "@/lib/types";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Loader2, BarChart, BrainCircuit } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "./ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "./ui/form";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";

function MarketForecaster() {
  const [forecast, setForecast] = useState<ForecastMarketTrendsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<ForecastMarketTrendsInput>({
    resolver: zodResolver(ForecastMarketTrendsInputSchema),
    defaultValues: {
      query: "",
    },
  });

  const onSubmit = async (data: ForecastMarketTrendsInput) => {
    setLoading(true);
    setError(null);
    setForecast(null);
    const result = await getMarketForecast(data);
    if (result.success && result.data) {
      setForecast(result.data);
    } else {
      setError(result.error || "Failed to generate forecast.");
    }
    setLoading(false);
  };

  const renderResult = () => {
    if (loading) {
      return (
        <div className="space-y-4 mt-4">
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-32 w-full" />
        </div>
      );
    }
    if (error) {
      return (
        <Alert variant="destructive" className="mt-4">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      );
    }
    if (forecast) {
      return (
        <div className="mt-6 space-y-6 animate-fade-in">
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BarChart className="h-5 w-5 text-primary" /> Data Summary</CardTitle>
              <CardDescription>A summary of the historical data used for this forecast.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{forecast.dataSummary}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BrainCircuit className="h-5 w-5 text-primary" /> AI-Powered Forecast</CardTitle>
              <CardDescription>Trend analysis for: <span className="font-bold text-foreground">{form.getValues('query')}</span></CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className="prose prose-sm dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: forecast.forecast.replace(/\n/g, '<br />') }}
              />
            </CardContent>
          </Card>
        </div>
      );
    }
    return null;
  }

  return (
    <Card className="bg-secondary/50">
      <CardHeader>
        <CardTitle>Advanced Market Forecast</CardTitle>
        <CardDescription>Use our RAG-powered AI agent to get trend forecasts based on historical data.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-2">
            <FormField
              control={form.control}
              name="query"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Input placeholder="Enter a stock ticker or sector (e.g. AAPL)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generate Forecast
            </Button>
          </form>
        </Form>
        {renderResult()}
      </CardContent>
    </Card>
  );
}


export function ExploreTab() {
  const [news, setNews] = useState<FinancialNewsOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError(null);
      const result = await getNewsUpdates();
      if (result.success && result.data) {
        setNews(result.data);
      } else {
        setError(result.error || "Failed to load news.");
      }
      setLoading(false);
    };
    fetchNews();
  }, []);

  const sentimentVariant = (sentiment: 'Positive' | 'Negative' | 'Neutral') => {
    switch (sentiment) {
      case 'Positive': return 'default';
      case 'Negative': return 'destructive';
      case 'Neutral': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <div className="w-full space-y-8">
        <div className="text-center">
            <h2 className="text-3xl font-bold">Explore Market Insights</h2>
            <p className="text-muted-foreground">Stay informed with the latest updates and AI-powered forecasts.</p>
        </div>

        <MarketForecaster />

        <div>
            <h3 className="text-2xl font-bold text-center mb-4">Latest Financial News</h3>
            {loading && (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Array.from({ length: 5 }).map((_, i) => (
                    <Card key={i}>
                        <CardHeader>
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        </CardHeader>
                        <CardContent>
                        <Skeleton className="h-16 w-full" />
                        </CardContent>
                        <CardFooter>
                        <Skeleton className="h-8 w-24" />
                        </CardFooter>
                    </Card>
                    ))}
                </div>
            )}
            {error && (
                <div className="flex items-center justify-center h-40 bg-background rounded-lg">
                    <p className="text-destructive">{error}</p>
                </div>
            )}
            {news && (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {news.newsItems.map((item, index) => (
                        <Card key={index} className="flex flex-col">
                        <CardHeader>
                            <CardTitle className="text-lg leading-tight">{item.title}</CardTitle>
                            <CardDescription className="flex items-center justify-between pt-2">
                            <span>{item.source}</span>
                            <Badge variant={sentimentVariant(item.sentiment)}>{item.sentiment}</Badge>
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-sm text-muted-foreground">{item.summary}</p>
                        </CardContent>
                        <CardFooter>
                            <Button asChild variant="secondary" size="sm" className="w-full">
                            <a href={item.url} target="_blank" rel="noopener noreferrer">
                                Read More <ArrowUpRight className="ml-2 h-4 w-4" />
                            </a>
                            </Button>
                        </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    </div>
  );
}

    