"use client";

import { useEffect, useState } from "react";
import { getNewsUpdates } from "@/lib/actions";
import { FinancialNewsOutput } from "@/lib/types";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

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
  
  const MacroCard = ({ title, value, forecast }: { title: string, value: string, forecast: string }) => (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-baseline">
            <div>
                <p className="text-xs text-muted-foreground">CURRENT</p>
                <p className="text-lg font-semibold">{value}</p>
            </div>
             <div>
                <p className="text-xs text-muted-foreground">GP FORECAST</p>
                <p className="text-lg font-semibold">{forecast}</p>
            </div>
        </div>
      </CardContent>
    </Card>
  )

  const ListCard = ({ title, items }: { title: string, items: {name: string, exp: string, forecast: string}[] }) => (
    <Card>
        <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle className="text-base">{title}</CardTitle>
                <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>MARKET EXP.</span>
                    <span>GP FORECAST</span>
                </div>
            </div>
        </CardHeader>
        <CardContent>
            <ul className="space-y-2">
                {items.map(item => (
                    <li key={item.name} className="flex justify-between items-center text-sm border-b pb-2 last:border-0">
                        <span>{item.name}</span>
                        <div className="flex gap-4 font-semibold">
                            <span>{item.exp}</span>
                            <span className="text-green-600">{item.forecast}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </CardContent>
    </Card>
  )


  return (
    <div className="w-full space-y-6">
        <div className="text-center">
            <h2 className="text-3xl font-bold">Keep an eye on the world around your portfolio</h2>
            <p className="text-muted-foreground">With our Economic Insights Engine</p>
        </div>

        <div>
            <h3 className="text-xl font-semibold mb-4">Macro overview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <MacroCard title="US Downturn Probability" value="-" forecast="24.9%" />
                <MacroCard title="US Unemployment Rate" value="+4.0% (Low)" forecast="+3.7%" />
                <MacroCard title="US Inflation (YoY)" value="+2.9% (Neutral)" forecast="+6.4%" />
                <MacroCard title="US 10-Year Bond Yield" value="+4.5% (High)" forecast="+5.4%" />
            </div>
        </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <ListCard title="Top sectors" items={[
                { name: 'Communication Services', exp: '+9.6%', forecast: '+7.7%' },
                { name: 'Information Technology', exp: '+9.3%', forecast: '+7.3%' },
                { name: 'Industrials', exp: '+7.7%', forecast: '+6.9%' },
            ]} />
            <ListCard title="Top countries" items={[
                { name: 'Brazil', exp: '+10.3%', forecast: '+9.1%' },
                { name: 'Australia', exp: '+9.2%', forecast: '+7.7%' },
                { name: 'South Africa', exp: '+9.3%', forecast: '+7.5%' },
            ]} />
            <ListCard title="Top asset classes" items={[
                { name: 'Large Cap US Companies (S&P 500)', exp: '+7.7%', forecast: '+6.4%' },
                { name: 'US Growth Companies (NASDAQ)', exp: '+8.1%', forecast: '+6.4%' },
                { name: 'Developed Markets Companies', exp: '+7.5%', forecast: '+6.3%' },
            ]} />
        </div>

        <div className="text-center">
            <Button variant="outline">Expand</Button>
        </div>

        <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4">Market News</h3>
            {loading && (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Array.from({ length: 3 }).map((_, i) => (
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
                    {news.newsItems.slice(0, 3).map((item, index) => (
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
