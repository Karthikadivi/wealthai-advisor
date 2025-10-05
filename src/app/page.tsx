
import { RetirementPlanner } from '@/components/retirement-planner';
import { Languages, Newspaper, Target, LineChart, Wrench, Search, Bell, HelpCircle, CircleUserRound, ChevronDown, Plus, Milestone, Menu } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExploreTab } from '@/components/explore-tab';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Sidebar } from '@/components/ui/sidebar';
import { WealthAdvisor } from '@/components/wealth-advisor';


const SidebarContent = () => (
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

export default function Home() {
  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar>
        <SidebarContent />
      </Sidebar>
      
      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between p-4 border-b">
           <div className="flex items-center gap-4">
             <Sidebar>
                <SidebarContent />
             </Sidebar>
             <Milestone className="h-8 w-8 text-primary hidden sm:block" />
             <h1 className="text-xl font-bold">PortfolioPilot</h1>
           </div>
          <Tabs defaultValue="plan">
            <TabsList>
              <TabsTrigger value="track">Track</TabsTrigger>
              <TabsTrigger value="plan">Plan</TabsTrigger>
              <TabsTrigger value="improve">Improve</TabsTrigger>
              <TabsTrigger value="explore">Explore</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex-1 max-w-md hidden lg:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search FAQs, securities, or ask AI..." className="pl-9" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <HelpCircle className="h-5 w-5" />
            </Button>
            <Avatar>
              <AvatarFallback>K</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main className="flex-1 p-6 bg-secondary/40">
          <Tabs defaultValue="plan" className="w-full">
            <TabsContent value="track">
                <WealthAdvisor />
            </TabsContent>
            <TabsContent value="plan">
                <RetirementPlanner />
            </TabsContent>
            <TabsContent value="improve">
                <div className="flex items-center justify-center h-96 bg-background rounded-lg">
                    <p className="text-muted-foreground">Portfolio Improvement feature coming soon!</p>
                </div>
            </TabsContent>
            <TabsContent value="explore">
                <ExploreTab />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
