"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface CartItem {
  productId: number
  productName: string
  quantity: number
  unitPrice: number
}

export function CreateSaleForm() {
  const [customerName, setCustomerName] = useState("")
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [productName, setProductName] = useState("")
  const [quantity, setQuantity] = useState("1")
  const [unitPrice, setUnitPrice] = useState("0")

  const addItem = () => {
    if (productName && quantity && unitPrice) {
      const newItem: CartItem = {
        productId: Date.now(),
        productName,
        quantity: Number.parseInt(quantity),
        unitPrice: Number.parseFloat(unitPrice),
      }
      setCartItems([...cartItems, newItem])
      setProductName("")
      setQuantity("1")
      setUnitPrice("0")
    }
  }

  const removeItem = (productId: number) => {
    setCartItems(cartItems.filter((item) => item.productId !== productId))
  }

  const total = cartItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Create sale:", { customerName, items: cartItems, total })
    // TODO: Call API endpoint to create sale
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Sale</CardTitle>
        <CardDescription>Add items and complete a transaction</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="customer">Customer Name</Label>
            <Input
              id="customer"
              placeholder="Enter customer name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
            />
          </div>

          {/* Add Items Section */}
          <div className="border-t pt-6">
            <h3 className="font-semibold mb-4">Add Items to Sale</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
              <div>
                <Label htmlFor="product" className="text-xs">
                  Product
                </Label>
                <Input
                  id="product"
                  placeholder="Product name"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="qty" className="text-xs">
                  Quantity
                </Label>
                <Input
                  id="qty"
                  type="number"
                  placeholder="Qty"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  min="1"
                />
              </div>
              <div>
                <Label htmlFor="price" className="text-xs">
                  Unit Price
                </Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="Price"
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(e.target.value)}
                  step="0.01"
                  min="0"
                />
              </div>
              <div className="flex items-end">
                <Button type="button" onClick={addItem} variant="outline" className="w-full bg-transparent">
                  Add
                </Button>
              </div>
            </div>

            {/* Cart Items */}
            {cartItems.length > 0 && (
              <div className="bg-muted p-4 rounded-lg mb-4">
                <div className="space-y-2">
                  {cartItems.map((item) => (
                    <div key={item.productId} className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium">{item.productName}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.quantity} x ${item.unitPrice.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold min-w-20 text-right">
                          ${(item.quantity * item.unitPrice).toFixed(2)}
                        </p>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.productId)}
                          className="text-destructive hover:bg-destructive/10"
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Total */}
          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">Total:</span>
              <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
            </div>

            <div className="flex gap-3">
              <Button type="submit" className="flex-1">
                Complete Sale
              </Button>
              <Button type="button" variant="outline" className="flex-1 bg-transparent">
                Clear
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
