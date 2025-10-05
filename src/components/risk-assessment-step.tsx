"use client";

import type { UseFormReturn } from 'react-hook-form';
import type { WealthWisdomForm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Info } from 'lucide-react';
import { Alert, AlertDescription } from "@/components/ui/alert";
import { FormField, FormMessage } from '@/components/ui/form';

interface RiskAssessmentStepProps {
  form: UseFormReturn<WealthWisdomForm>;
  onBack: () => void;
  onNext: () => void;
}

const riskLevels = [
    { id: 1, title: 'Conservative', loss: '-10% loss in downturn', icon: '$' },
    { id: 2, title: 'Moderately conservative', loss: '-20% loss in downturn', icon: '$$' },
    { id: 3, title: 'Moderately aggressive', loss: '-30% loss in downturn', icon: '$$$' },
    { id: 4, title: 'Aggressive', loss: '-40% loss in downturn', icon: '$$$$' },
    { id: 5, title: 'Very aggressive', loss: '-50% loss in downturn', icon: '$$$$$' },
];


export function RiskAssessmentStep({ form, onBack, onNext }: RiskAssessmentStepProps) {
  const selectedRisk = form.watch('riskTolerance');

  const handleSelect = (riskId: number) => {
    form.setValue('riskTolerance', riskId, { shouldValidate: true });
    // Also setting comfort level to the same value for schema compliance
    form.setValue('comfortWithMarketFluctuations', riskId, { shouldValidate: true });
  };

  const DollarIcon = ({ level }: { level: number }) => {
    const icons = [];
    if (level <= 3) {
      icons.push(<span key="1" className="text-xl font-bold text-primary">{'$'.repeat(level)}</span>);
    } else {
        const fullRows = Math.floor(level / 3);
        const remainder = level % 3;
        for(let i = 0; i < fullRows; i++) {
            icons.push(<div key={`row-${i}`} className="text-sm font-bold text-primary">{'$'.repeat(3)}</div>);
        }
        if (remainder > 0) {
            icons.push(<div key="remainder" className="text-sm font-bold text-primary">{'$'.repeat(remainder)}</div>);
        }
    }
    return <div className="flex flex-col items-center">{icons}</div>
  };


  return (
    <div className="w-full max-w-4xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {riskLevels.slice(0, 3).map((risk) => (
                <Card
                    key={risk.id}
                    className={cn(
                    'cursor-pointer transition-all hover:shadow-md hover:border-primary',
                    selectedRisk === risk.id && 'border-primary ring-2 ring-primary'
                    )}
                    onClick={() => handleSelect(risk.id)}
                >
                    <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-4 h-full">
                        <div className={cn("flex items-center justify-center h-12 w-12 rounded-full bg-secondary", selectedRisk === risk.id && "bg-primary/20 text-primary")}>
                            <DollarIcon level={risk.id} />
                        </div>
                        <p className="font-semibold">{risk.title}</p>
                        <p className="text-sm text-muted-foreground">{risk.loss}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 justify-center max-w-2xl mx-auto">
             {riskLevels.slice(3).map((risk) => (
                <Card
                    key={risk.id}
                    className={cn(
                    'cursor-pointer transition-all hover:shadow-md hover:border-primary',
                    selectedRisk === risk.id && 'border-primary ring-2 ring-primary'
                    )}
                    onClick={() => handleSelect(risk.id)}
                >
                    <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-4 h-full">
                        <div className={cn("flex items-center justify-center h-12 w-12 rounded-full bg-secondary", selectedRisk === risk.id && "bg-primary/20 text-primary")}>
                             <DollarIcon level={risk.id} />
                        </div>
                        <p className="font-semibold">{risk.title}</p>
                        <p className="text-sm text-muted-foreground">{risk.loss}</p>
                    </CardContent>
                </Card>
            ))}
        </div>

        <FormField
            control={form.control}
            name="riskTolerance"
            render={() => (
                <FormMessage className="text-center mb-4" />
            )}
        />

        <Alert className="max-w-2xl mx-auto mb-8 bg-transparent border-dashed justify-center">
            <Info className="h-4 w-4" />
            <AlertDescription>
                Your risk preference is critical to your portfolio analysis, scoring, and recommendations.
            </AlertDescription>
        </Alert>

        <div className="flex justify-between items-center w-full max-w-4xl mx-auto">
            <Button variant="ghost" onClick={onBack}>Back</Button>
            <Button onClick={onNext}>Next</Button>
        </div>
    </div>
  );
}
