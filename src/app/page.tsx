
import { WealthAdvisor } from '@/components/wealth-advisor';
import { Bot, Languages, Newspaper, Target, LineChart, Wrench, Search, Bell, Lock, CircleUserRound, ChevronDown, Edit, Copy, ClipboardList, ShoppingCart, Home as HomeIcon, Megaphone, BarChart2, Library, Telescope, Milestone, Grip } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExploreTab } from '@/components/explore-tab';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarTrigger } from '@/components/ui/sidebar';


export default function Home() {
  return (
    <div className="flex">
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center justify-between p-2">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="w-full justify-start gap-2 px-2">
                <span className="font-semibold">Net Worth Portfolio</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1 px-2">
            <Button variant="outline" size="sm" className="h-auto aspect-square flex-col gap-1">
              <Edit className="h-4 w-4" />
              <span className="text-xs">Edit</span>
            </Button>
            <Button variant="outline" size="sm" className="h-auto aspect-square flex-col gap-1">
              <Copy className="h-4 w-4" />
              <span className="text-xs">Optimize</span>
            </Button>
            <Button variant="outline" size="sm" className="h-auto aspect-square flex-col gap-1">
              <ClipboardList className="h-4 w-4" />
              <span className="text-xs">Draft</span>
            </Button>
            <Button variant="outline" size="sm" className="h-auto aspect-square flex-col gap-1">
              <ShoppingCart className="h-4 w-4" />
              <span className="text-xs">Trades</span>
            </Button>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <HomeIcon />
                Home
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarGroup>
              <SidebarGroupLabel>News</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Megaphone />
                    Macro Insights
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <BarChart2 />
                    Portfolio Insights
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Research</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Bot />
                    AI Equity Research
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Library />
                    Macro Explorer
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Telescope />
                    Security Explorer
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarGroupContent>
            </SidebarGroup>
             <SidebarGroup>
              <SidebarGroupLabel>Opportunities</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Milestone />
                    Market Overview
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <main className="w-full flex-grow flex flex-col">
          <header className="w-full flex justify-between items-center py-2 px-4 border-b">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="md:hidden" />
               <div className="flex items-center gap-2">
                <Grip className="h-8 w-8 text-primary" />
                <h1 className="text-xl font-bold font-headline text-foreground hidden sm:block">
                  PortfolioPilot
                </h1>
              </div>
            </div>
             <div className="flex-1 max-w-lg px-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search FAQs, securities, or ask AI..." className="pl-9" />
                </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Lock className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
               <Button variant="ghost" size="icon">
                <CircleUserRound className="h-5 w-5" />
              </Button>
            </div>
          </header>

          <div className="flex-1 p-4">
            <Tabs defaultValue="explore" className="w-full">
              <TabsList className="h-12">
                <TabsTrigger value="track" className="h-full text-base gap-2 px-4">
                  <LineChart className="h-5 w-5" /> Track
                </TabsTrigger>
                <TabsTrigger value="plan" className="h-full text-base gap-2 px-4">
                  <Target className="h-5 w-5" /> Plan
                </TabsTrigger>
                <TabsTrigger value="improve" className="h-full text-base gap-2 px-4">
                  <Wrench className="h-5 w-5" /> Improve
                </TabsTrigger>
                <TabsTrigger value="explore" className="h-full text-base gap-2 px-4">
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
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
