
"use client";

import { useEffect, useState } from "react";
import { getPortfolioImprovements } from "@/lib/actions";
import { RecommendationResult, type GeneratePortfolioImprovementsOutput } from "@/lib/types";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Loader2, Lightbulb, TrendingUp } from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Badge } from "./ui/badge";

interface ImprovementTabProps {
    portfolio: RecommendationResult;
}

export function ImprovementTab({ portfolio }: ImprovementTabProps) {
    const [improvements, setImprovements] = useState<GeneratePortfolioImprovementsOutput | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchImprovements = async () => {
            setLoading(true);
            setError(null);

            const result = await getPortfolioImprovements({
                currentPortfolio: portfolio,
            });

            if (result.success && result.data) {
                setImprovements(result.data);
            } else {
                setError(result.error || "Failed to generate portfolio improvements.");
            }
            setLoading(false);
        }
        fetchImprovements();
    }, [portfolio]);
    
    const impactVariant = (impact: 'High' | 'Medium' | 'Low') => {
        switch (impact) {
          case 'High': return 'destructive';
          case 'Medium': return 'default';
          case 'Low': return 'secondary';
          default: return 'outline';
        }
    }

    const renderContent = () => {
        if (loading) {
            return (
                <div className="space-y-6">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold">Analyzing Market News...</h2>
                        <p className="text-muted-foreground">Our AI is scanning the latest market updates to find opportunities for you.</p>
                    </div>
                    <div className="space-y-4">
                        <Skeleton className="h-28 w-full" />
                        <Skeleton className="h-28 w-full" />
                        <Skeleton className="h-28 w-full" />
                    </div>
                </div>
            )
        }

        if (error) {
            return (
                 <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )
        }

        if (improvements && improvements.improvements.length > 0) {
            return (
                <div className="space-y-6 animate-fade-in">
                     <div className="text-center">
                        <h2 className="text-3xl font-bold">Portfolio Improvement Suggestions</h2>
                        <p className="text-muted-foreground">Tactical adjustments based on the latest market news.</p>
                    </div>
                    {improvements.improvements.map((item, index) => (
                        <Card key={index}>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="flex items-center gap-2"><Lightbulb className="h-5 w-5 text-primary" /> {item.suggestion}</CardTitle>
                                    <Badge variant={impactVariant(item.impact)}>{item.impact} Impact</Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">{item.rationale}</p>
                            </CardContent>
                        </Card>
                    ))}
                     <Alert>
                        <TrendingUp className="h-4 w-4" />
                        <AlertTitle>Disclaimer</AlertTitle>
                        <AlertDescription>
                            These suggestions are based on automated analysis and are not a substitute for professional financial advice. Consider your own financial situation before making any decisions.
                        </AlertDescription>
                    </Alert>
                </div>
            )
        }

        return (
             <div className="text-center h-full flex flex-col items-center justify-center p-8 bg-background rounded-lg">
                <h3 className="text-2xl font-bold mb-4">No Immediate Improvements Found</h3>
                <p className="text-muted-foreground max-w-md mb-8">
                   Based on the current news, your portfolio appears well-positioned. Check back later for new suggestions.
                </p>
            </div>
        )
    }

    return (
        <div>
            {renderContent()}
        </div>
    );
}
