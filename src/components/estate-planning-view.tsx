
"use client";

import { useEffect, useState } from "react";
import { getEstatePlan } from "@/lib/actions";
import { WealthWisdomForm, type GenerateEstatePlanOutput } from "@/lib/types";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Loader2, FileText, Gavel, Handshake, BadgeCheck } from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Badge } from "./ui/badge";

interface EstatePlanningViewProps {
    formData: WealthWisdomForm;
}

export function EstatePlanningView({ formData }: EstatePlanningViewProps) {
    const [hasChildren, setHasChildren] = useState(false);
    const [estatePlan, setEstatePlan] = useState<GenerateEstatePlanOutput | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGeneratePlan = async () => {
        setLoading(true);
        setError(null);
        setEstatePlan(null);

        const result = await getEstatePlan({
            age: formData.age,
            country: formData.country,
            netWorth: formData.netWorth,
            hasChildren: hasChildren,
        });

        if (result.success && result.data) {
            setEstatePlan(result.data);
        } else {
            setError(result.error || "Failed to generate estate plan.");
        }
        setLoading(false);
    }
    
    const priorityVariant = (priority: 'High' | 'Medium' | 'Low') => {
        switch (priority) {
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
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-20 w-full" />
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

        if (estatePlan) {
            return (
                <div className="space-y-6 animate-fade-in">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Gavel className="h-5 w-5 text-primary" /> Recommended Documents</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <div className="space-y-4">
                                {estatePlan.recommendedDocuments.map(doc => (
                                    <div key={doc.name} className="p-4 border rounded-lg">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4 className="font-semibold">{doc.name}</h4>
                                                <p className="text-sm text-muted-foreground">{doc.description}</p>
                                            </div>
                                            <Badge variant={priorityVariant(doc.priority)}>{doc.priority}</Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Handshake className="h-5 w-5 text-primary" /> General Advice</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="list-disc pl-5 space-y-2 text-sm">
                                {estatePlan.generalAdvice.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5 text-primary" /> Country-Specific Considerations</CardTitle>
                            <CardDescription>Based on your residence in {formData.country}.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <p className="text-sm">{estatePlan.countrySpecificConsiderations}</p>
                        </CardContent>
                    </Card>

                    <Alert>
                        <BadgeCheck className="h-4 w-4" />
                        <AlertTitle>Disclaimer</AlertTitle>
                        <AlertDescription>
                            This is a high-level educational guide and not legal advice. Consult a qualified legal professional in your jurisdiction.
                        </AlertDescription>
                    </Alert>
                </div>
            )
        }

        return (
             <div className="text-center h-full flex flex-col items-center justify-center p-8 bg-background rounded-lg">
                <h3 className="text-2xl font-bold mb-4">Let's Create Your Estate Plan</h3>
                <p className="text-muted-foreground max-w-md mb-8">
                    To provide you with the most relevant guidance, please confirm a few details.
                </p>
                <div className="flex items-center space-x-2 mb-8">
                    <Checkbox id="hasChildren" checked={hasChildren} onCheckedChange={(checked) => setHasChildren(Boolean(checked))} />
                    <Label htmlFor="hasChildren" className="text-base">I have children / dependents</Label>
                </div>
                <Button onClick={handleGeneratePlan} disabled={loading}>
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Generate Estate Plan
                </Button>
            </div>
        )
    }

    return (
        <div>
            {renderContent()}
        </div>
    );
}
