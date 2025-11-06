"use client"

import { Sidebar } from "@/components/sidebar"
import { CustomersTable } from "@/components/customers-table"
import { CustomerForm } from "@/components/customer-form"
import { useState } from "react"

interface Customer {
  id: number
  name: string
  email: string
  phone: string
  totalPurchases: number
  lastPurchase: string
  joinDate: string
}

const mockCustomers: Customer[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    totalPurchases: 1250.0,
    lastPurchase: "2024-01-15",
    joinDate: "2023-06-10",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+1 (555) 234-5678",
    totalPurchases: 980.5,
    lastPurchase: "2024-01-14",
    joinDate: "2023-08-22",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    phone: "+1 (555) 345-6789",
    totalPurchases: 2150.0,
    lastPurchase: "2024-01-13",
    joinDate: "2023-03-15",
  },
]

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | undefined>()
  const [showForm, setShowForm] = useState(false)

  const handleAddCustomer = (data: Partial<Customer>) => {
    if (selectedCustomer) {
      setCustomers(customers.map((c) => (c.id === selectedCustomer.id ? { ...c, ...data } : c)))
    } else {
      const newCustomer: Customer = {
        id: Math.max(...customers.map((c) => c.id), 0) + 1,
        name: data.name || "",
        email: data.email || "",
        phone: data.phone || "",
        totalPurchases: 0,
        lastPurchase: "N/A",
        joinDate: new Date().toISOString().split("T")[0],
      }
      setCustomers([...customers, newCustomer])
    }
    setShowForm(false)
    setSelectedCustomer(undefined)
  }

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer)
    setShowForm(true)
  }

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this customer?")) {
      setCustomers(customers.filter((c) => c.id !== id))
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setSelectedCustomer(undefined)
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto md:ml-0">
        <header className="bg-card border-b border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Customers</h2>
              <p className="text-muted-foreground mt-1">Manage your customer database and information</p>
            </div>
            <button
              onClick={() => {
                setSelectedCustomer(undefined)
                setShowForm(!showForm)
              }}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              {showForm ? "Close" : "Add Customer"}
            </button>
          </div>
        </header>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {showForm && (
              <div className="lg:col-span-1">
                <CustomerForm customer={selectedCustomer} onSubmit={handleAddCustomer} onCancel={handleCancel} />
              </div>
            )}
            <div className={showForm ? "lg:col-span-2" : "lg:col-span-3"}>
              <CustomersTable customers={customers} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
