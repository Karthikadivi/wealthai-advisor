
import { WealthAdvisor } from '@/components/wealth-advisor';
import { Bot, Languages, Newspaper, Target, LineChart, Wrench } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExploreTab } from '@/components/explore-tab';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center p-4 bg-secondary/40">
      <header className="w-full max-w-6xl flex justify-between items-center py-4">
        <div className="flex items-center gap-2">
          <Bot className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline text-foreground">
            WealthAI Advisor
          </h1>
        </div>
      </header>
      <main className="w-full flex-grow flex items-start justify-center">
        <Tabs defaultValue="plan" className="w-full max-w-6xl">
          <TabsList className="grid w-full grid-cols-4 h-16">
            <TabsTrigger value="track" className="h-full text-base gap-2">
              <LineChart className="h-5 w-5" /> Track
            </TabsTrigger>
            <TabsTrigger value="plan" className="h-full text-base gap-2">
              <Target className="h-5 w-5" /> Plan
            </TabsTrigger>
            <TabsTrigger value="improve" className="h-full text-base gap-2">
              <Wrench className="h-5 w-5" /> Improve
            </TabsTrigger>
            <TabsTrigger value="explore" className="h-full text-base gap-2">
              <Newspaper className="h-5 w-5" /> Explore
            </TabsTrigger>
          </TabsList>
          <TabsContent value="track" className="py-6">
             <div className="flex items-center justify-center h-96 bg-background rounded-lg">
                <p className="text-muted-foreground">Portfolio Tracking feature coming soon!</p>
            </div>
          </TabsContent>
          <TabsContent value="plan" className="py-6">
            <WealthAdvisor />
          </TabsContent>
          <TabsContent value="improve" className="py-6">
             <div className="flex items-center justify-center h-96 bg-background rounded-lg">
                <p className="text-muted-foreground">Portfolio Improvement feature coming soon!</p>
            </div>
          </TabsContent>
          <TabsContent value="explore" className="py-6">
            <ExploreTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
