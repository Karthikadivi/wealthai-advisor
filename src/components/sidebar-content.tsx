
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Plus } from 'lucide-react';

export const SidebarContent = () => (
    <aside className="w-64 border-r flex flex-col p-4 space-y-6 bg-background h-full">
    <div className="space-y-2 pt-4">
        <Card className="bg-primary/10 border-primary/50">
            <CardContent className="p-3">
                 <div className="flex justify-between items-center text-sm">
                    <p>Getting started</p>
                    <p>0/7</p>
                </div>
                <Progress value={0} className="h-2 mt-1" />
            </CardContent>
        </Card>
    </div>
     <div className="space-y-1">
        <p className="text-sm font-semibold text-muted-foreground">PORTFOLIO SCORE</p>
        <p className="text-xs text-muted-foreground">Net Worth Portfolio</p>
        <p className="text-2xl font-bold text-yellow-600">736 &gt;</p>
    </div>

  </aside>
)