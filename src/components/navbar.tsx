
"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, ChevronDown, Laptop, Users, FlaskConical, Info, Calendar as CalendarIcon, Phone, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Speakers", href: "/speakers" },
  { name: "Timeline", href: "/timeline" },
  {
    name: "Paper Submission",
    href: "#",
    dropdown: [
      { name: "Abstract Template", href: "/submission/abstract-template" },
      { name: "Full Paper Template", href: "/submission/full-paper-template" },
      { name: "Presentation Template", href: "/submission/presentation-template" },
      { name: "Guidebook", href: "/submission/guidebook" },
      { name: "Review Process", href: "/submission/review-process" },
      { name: "Ethics Statement", href: "/submission/ethics" },
    ],
  },
  {
    name: "Notification",
    href: "#",
    dropdown: [
      { name: "Presenters", href: "/notifications/presenters" },
      { name: "Participants", href: "/notifications/participants" },
    ],
  },
  { name: "Contact", href: "/contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-20 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-headline font-bold text-2xl tracking-tight text-primary">
              ICoDSS <span className="text-secondary">2026</span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navigation.map((item) => (
            item.dropdown ? (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
                  {item.name} <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  {item.dropdown.map((subItem) => (
                    <DropdownMenuItem key={subItem.name} asChild>
                      <Link href={subItem.href}>{subItem.name}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            )
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="outline" className="border-primary text-primary hover:bg-primary/10" asChild>
            <Link href="/submit">Submit Abstract</Link>
          </Button>
          <Button className="bg-secondary hover:bg-secondary/90 text-white" asChild>
            <Link href="/register">Register Now</Link>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex items-center gap-4">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-10">
                {navigation.map((item) => (
                  <div key={item.name} className="flex flex-col gap-3">
                    <Link
                      href={item.href}
                      className="text-lg font-headline font-semibold"
                      onClick={() => !item.dropdown && setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                    {item.dropdown && (
                      <div className="flex flex-col gap-2 ml-4 border-l pl-4 border-primary/20">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="text-sm text-muted-foreground hover:text-primary"
                            onClick={() => setIsOpen(false)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="flex flex-col gap-3 mt-4">
                  <Button className="w-full bg-primary" asChild onClick={() => setIsOpen(false)}>
                    <Link href="/submit">Submit Abstract</Link>
                  </Button>
                  <Button variant="outline" className="w-full border-secondary text-secondary" asChild onClick={() => setIsOpen(false)}>
                    <Link href="/register">Register Now</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
