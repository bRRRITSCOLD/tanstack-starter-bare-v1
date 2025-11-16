import React, { useState } from 'react';
import { PanelLeft, Plus, MessageSquare, Archive, Grid2x2, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Left Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-[#2a2a2a] border-r border-[#3a3a3a] flex flex-col transition-all duration-300`}>
        {/* Sidebar Header */}
        <div className="p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="h-10 w-10 rounded-lg text-muted-foreground hover:bg-[#3a3a3a] hover:text-foreground"
          >
            <PanelLeft className="h-5 w-5" />
          </Button>
        </div>

        {/* New Chat Button */}
        <div className="p-3">
          <Button
            className={`w-full ${sidebarOpen ? 'justify-start' : 'justify-center'} h-11 rounded-lg bg-[#d97757] hover:bg-[#e08563]`}
          >
            <Plus className="h-5 w-5" />
            {sidebarOpen && <span className="ml-2">New chat</span>}
          </Button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-2 space-y-1">
          <Button
            variant="ghost"
            className={`w-full ${sidebarOpen ? 'justify-start' : 'justify-center'} h-11 rounded-lg text-muted-foreground hover:bg-[#3a3a3a] hover:text-foreground`}
          >
            <MessageSquare className="h-5 w-5" />
            {sidebarOpen && <span className="ml-3">Chats</span>}
          </Button>
          
          <Button
            variant="ghost"
            className={`w-full ${sidebarOpen ? 'justify-start' : 'justify-center'} h-11 rounded-lg text-muted-foreground hover:bg-[#3a3a3a] hover:text-foreground`}
          >
            <Archive className="h-5 w-5" />
            {sidebarOpen && <span className="ml-3">Projects</span>}
          </Button>
          
          <Button
            variant="ghost"
            className={`w-full ${sidebarOpen ? 'justify-start' : 'justify-center'} h-11 rounded-lg text-muted-foreground hover:bg-[#3a3a3a] hover:text-foreground`}
          >
            <Grid2x2 className="h-5 w-5" />
            {sidebarOpen && <span className="ml-3">Artifacts</span>}
          </Button>
        </nav>

        {/* User Profile at Bottom */}
        <div className="p-3 border-t border-[#3a3a3a]">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className={`w-full ${sidebarOpen ? 'justify-between' : 'justify-center'} h-12 hover:bg-[#3a3a3a]`}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-muted text-foreground text-sm">
                      B
                    </AvatarFallback>
                  </Avatar>
                  {sidebarOpen && (
                    <div className="flex flex-col items-start text-sm">
                      <span className="text-foreground">Blaine</span>
                      <span className="text-muted-foreground text-xs">Free plan</span>
                    </div>
                  )}
                </div>
                {sidebarOpen && <ChevronDown className="h-4 w-4 text-muted-foreground" />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side="right" className="w-56 bg-[#2a2a2a] border-[#3a3a3a]">
              <DropdownMenuLabel className="text-muted-foreground">blainerrichardson@gmail.com</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-[#3a3a3a]" />
              <DropdownMenuItem className="hover:bg-[#3a3a3a] focus:bg-[#3a3a3a] text-foreground">
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem className="hover:bg-[#3a3a3a] focus:bg-[#3a3a3a] text-foreground">
                Language
              </DropdownMenuItem>
              <DropdownMenuItem className="hover:bg-[#3a3a3a] focus:bg-[#3a3a3a] text-foreground">
                Get help
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-[#3a3a3a]" />
              <DropdownMenuItem className="hover:bg-[#3a3a3a] focus:bg-[#3a3a3a] text-foreground">
                Upgrade plan
              </DropdownMenuItem>
              <DropdownMenuItem className="hover:bg-[#3a3a3a] focus:bg-[#3a3a3a] text-foreground">
                Download Claude for Mac
              </DropdownMenuItem>
              <DropdownMenuItem className="hover:bg-[#3a3a3a] focus:bg-[#3a3a3a] text-foreground">
                Learn more
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-[#3a3a3a]" />
              <DropdownMenuItem className="hover:bg-[#3a3a3a] focus:bg-[#3a3a3a] text-destructive">
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Header Bar */}
        <header className="h-14 border-b border-[#3a3a3a] flex items-center justify-between px-4 bg-[#212121]">
          <div className="flex items-center gap-3">
            <h1 className="text-sm text-muted-foreground">Claude.ai navbar recreation with shadcn UI</h1>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          {/* Your main content goes here */}
        </main>
      </div>
    </div>
  );
}