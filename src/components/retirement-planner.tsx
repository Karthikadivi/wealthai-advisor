
"use client";

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { AlertCircle, Info, HelpCircle } from 'lucide-react';

export function RetirementPlanner() {
    const [currentAge, setCurrentAge] = useState('24');
    const [retirementAge, setRetirementAge] = useState('67');
    const [lifeExpectancy, setLifeExpectancy] = useState('95');
    const [socialSecurity, setSocialSecurity] = useState('0');
    const [pension, setPension] = useState('0');
    const [chartData, setChartData] = useState<any[]>([]);

    useEffect(() => {
        const data = Array.from({ length: 14 }, (_, i) => {
            const year = 2025 + i * 5;
            const baseValue = 1000000 + (i * 1500000);
            return {
                year: year.toString(),
                projected: baseValue * (1 + Math.random() * 0.2),
                actual: baseValue * (1 - Math.random() * 0.1),
            };
        });
        setChartData(data);
    }, []);


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
        <Card className="col-span-1">
            <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Scenario settings</h3>
                <div className="space-y-4">
                    <div>
                        <Label htmlFor="current-age">Current age *</Label>
                        <Input id="current-age" value={currentAge} onChange={e => setCurrentAge(e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="retirement-age">Retirement age *</Label>
                        <Input id="retirement-age" value={retirementAge} onChange={e => setRetirementAge(e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="life-expectancy">Life expectancy *</Label>
                        <Input id="life-expectancy" value={lifeExpectancy} onChange={e => setLifeExpectancy(e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="social-security">Social security benefits *</Label>
                         <div className="relative">
                            <span className="absolute inset-y-0 left-3 flex items-center text-muted-foreground text-sm">$</span>
                            <Input id="social-security" value={socialSecurity} onChange={e => setSocialSecurity(e.target.value)} className="pl-6 pr-12"/>
                             <span className="absolute inset-y-0 right-4 flex items-center text-muted-foreground text-sm">/yr</span>
                        </div>
                    </div>
                     <div>
                        <Label htmlFor="pension">Pension & other retirement income *</Label>
                        <div className="relative">
                             <span className="absolute inset-y-0 left-3 flex items-center text-muted-foreground text-sm">$</span>
                            <Input id="pension" value={pension} onChange={e => setPension(e.target.value)} className="pl-6 pr-12" />
                            <span className="absolute inset-y-0 right-4 flex items-center text-muted-foreground text-sm">/yr</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
        <div className="lg:col-span-2">
            <div className="flex gap-2 mb-4">
                <Button variant="secondary">Retirement Planning</Button>
                <Button variant="outline">Estate Planning</Button>
            </div>
             <div className="mb-6">
                 <h2 className="text-xl font-bold">We ran 1,000 simulations of your future life in various market conditions.</h2>
                 <div className="flex items-center gap-2">
                    <p className="text-2xl font-bold">99% of them were successful</p>
                    <Info className="h-5 w-5 text-muted-foreground" />
                 </div>
                <p className="text-muted-foreground">You have a 99% chance of fully funding your retirement through 95 when using selected assumptions.</p>
                <a href="#" className="text-sm text-primary hover:underline">Learn how it works &gt;</a>
            </div>
             <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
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
                        <Line type="monotone" dataKey="projected" stroke="hsl(var(--foreground))" strokeWidth={2} dot={false} name="Projected Growth" />
                        <Line type="monotone" dataKey="actual" stroke="hsl(var(--primary))" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Target" />
                    </LineChart>
                </ResponsiveContainer>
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
