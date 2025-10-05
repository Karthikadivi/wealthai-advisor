
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Plus } from 'lucide-react';

export const SidebarContent = () => (
    <aside className="w-64 border-r flex flex-col p-4 space-y-6 bg-background h-full">
    <div>
      <p className="text-sm text-muted-foreground">NET WORTH</p>
      <p className="text-2xl font-bold">$312,409 &gt;</p>
    </div>
    <Button variant="outline" className="w-full">
      <Plus className="mr-2 h-4 w-4" /> Add an asset
    </Button>
    <div className="space-y-4 text-sm">
      <div>
        <p className="font-semibold text-muted-foreground">SECURITIES</p>
        <div className="flex justify-between">
          <span>Demo Portfolio</span>
          <span>$312,409</span>
        </div>
      </div>
       <div>
        <p className="font-semibold text-muted-foreground">REAL ESTATE</p>
        <div className="flex justify-between">
          <span>-</span>
          <span>$0</span>
        </div>
      </div>
       <div>
        <p className="font-semibold text-muted-foreground">PRIVATE EQUITY</p>
        <div className="flex justify-between">
          <span>-</span>
          <span>$0</span>
        </div>
      </div>
       <div>
        <p className="font-semibold text-muted-foreground">CASH</p>
        <div className="flex justify-between">
          <span>-</span>
          <span>$0</span>
        </div>
      </div>
      <div>
        <p className="font-semibold text-muted-foreground">OTHER ASSETS</p>
        <div className="flex justify-between">
           <span>-</span>
          <span>$0</span>
        </div>
      </div>
    </div>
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