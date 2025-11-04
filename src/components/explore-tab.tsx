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

  return (
    <div className="w-full space-y-6">
        <div className="text-center">
            <h2 className="text-3xl font-bold">Explore Market News</h2>
            <p className="text-muted-foreground">Stay informed with the latest updates from global financial markets.</p>
        </div>

        <div>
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
