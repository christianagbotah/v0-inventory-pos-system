"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Product {
  id: number
  sku: string
  name: string
  category: string
  quantity: number
  reorderLevel: number
  unitPrice: number
  totalValue: number
  lastRestocked: string
}

interface InventoryTableProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id: number) => void
}

export function InventoryTable({ products, onEdit, onDelete }: InventoryTableProps) {
  const getLowStockClass = (quantity: number, reorderLevel: number) => {
    if (quantity <= reorderLevel) return "text-destructive font-semibold"
    if (quantity <= reorderLevel * 1.5) return "text-yellow-600 font-semibold"
    return "text-accent font-semibold"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory</CardTitle>
        <CardDescription>Manage your product inventory and stock levels</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">SKU</th>
                <th className="text-left py-3 px-4 font-semibold">Product Name</th>
                <th className="text-left py-3 px-4 font-semibold">Category</th>
                <th className="text-left py-3 px-4 font-semibold">Quantity</th>
                <th className="text-left py-3 px-4 font-semibold">Reorder Level</th>
                <th className="text-left py-3 px-4 font-semibold">Unit Price</th>
                <th className="text-left py-3 px-4 font-semibold">Total Value</th>
                <th className="text-left py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4 font-mono text-primary">{product.sku}</td>
                  <td className="py-3 px-4 font-medium">{product.name}</td>
                  <td className="py-3 px-4">{product.category}</td>
                  <td className={`py-3 px-4 ${getLowStockClass(product.quantity, product.reorderLevel)}`}>
                    {product.quantity}
                  </td>
                  <td className="py-3 px-4">{product.reorderLevel}</td>
                  <td className="py-3 px-4">${product.unitPrice.toFixed(2)}</td>
                  <td className="py-3 px-4 font-semibold">${product.totalValue.toFixed(2)}</td>
                  <td className="py-3 px-4 flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => onEdit(product)}>
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" className="text-destructive" onClick={() => onDelete(product.id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
