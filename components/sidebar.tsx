"use client"

import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"

export function Sidebar() {
  const { logout, user } = useAuth()
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: "📊" },
    { href: "/sales", label: "Sales", icon: "💳" },
    { href: "/customers", label: "Customers", icon: "👥" },
    { href: "/inventory", label: "Inventory", icon: "📦" },
  ]

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-40 p-2 bg-primary text-primary-foreground rounded-lg"
      >
        ☰
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"} md:relative md:translate-x-0 z-30`}
      >
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="text-xl font-bold">Inventory POS</h1>
        </div>

        <nav className="p-6 space-y-2">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className="w-full justify-start text-left hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-sidebar-border space-y-3">
          <div className="text-sm">
            <p className="font-semibold">{user?.name}</p>
            <p className="text-sidebar-foreground/60 text-xs">{user?.email}</p>
          </div>
          <Button
            onClick={logout}
            variant="outline"
            className="w-full text-destructive border-destructive hover:bg-destructive/10 bg-transparent"
          >
            Logout
          </Button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 md:hidden z-20" onClick={() => setIsOpen(false)} />}
    </>
  )
}
