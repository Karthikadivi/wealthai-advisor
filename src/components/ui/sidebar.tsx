"use client"

import * as React from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"

type SidebarContextType = {
  isOpen: boolean
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const SidebarContext = React.createContext<SidebarContextType | undefined>(
  undefined
)

export const useSidebar = () => {
  const context = React.useContext(SidebarContext)
  if (context === undefined) {
    throw new Error("useSidebar must be used within a SidebarProvider")
  }
  return context
}

export const SidebarProvider = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <SidebarContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </SidebarContext.Provider>
  )
}

export const Sidebar = ({ children }: { children: React.ReactNode }) => {
  const isMobile = useIsMobile()
  const { isOpen, setIsOpen } = useSidebar()

  // On the server, isMobile is null. Render the button that will be shown on mobile, but it's part of the layout so it won't cause a mismatch.
  // On the client, when isMobile is false (desktop), we render the full sidebar.
  // When isMobile is true, we render the sheet-based mobile sidebar.
  
  if (isMobile) {
    return (
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0">
          {children}
        </SheetContent>
      </Sheet>
    )
  }

  // This will be rendered on the server and on desktop clients.
  return (
    <>
      <Button variant="ghost" size="icon" className="md:hidden">
        <Menu />
        <span className="sr-only">Toggle Menu</span>
      </Button>
      <aside className="hidden md:block">{children}</aside>
    </>
  )
}
