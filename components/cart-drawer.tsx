"use client"

import { X, Plus, Minus, ShoppingBag } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { useCart } from "@/components/cart-context"
import { CheckoutForm } from "@/components/checkout-form"

export function CartDrawer() {
  const { items, removeItem, addItem, totalPrice, isOpen, setIsOpen } = useCart()
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const handleCheckout = () => {
    setCheckoutOpen(true)
  }

  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <aside
        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-card shadow-2xl"
        role="dialog"
        aria-label="Carrito de compras"
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="font-serif text-xl font-bold text-card-foreground">Tu carrito</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="rounded-full p-2 text-muted-foreground hover:bg-secondary transition-colors"
            aria-label="Cerrar carrito"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-center text-muted-foreground">
              Tu carrito esta vacio. Agrega algunos tennis increibles.
            </p>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
            >
              Seguir comprando
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="flex flex-col gap-4">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-4 rounded-lg border border-border bg-background p-3"
                  >
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-secondary">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-semibold text-card-foreground">
                          {item.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {"$"}{item.price.toLocaleString("es-MX")}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-secondary"
                          aria-label={`Quitar uno de ${item.name}`}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-sm font-medium text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => addItem(item)}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-secondary"
                          aria-label={`Agregar otro ${item.name}`}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border px-6 py-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-base font-medium text-muted-foreground">Total</span>
                <span className="text-xl font-bold text-foreground">
                  {"$"}{totalPrice.toLocaleString("es-MX")}
                </span>
              </div>
              <button 
                onClick={handleCheckout}
                className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
              >
                Proceder al pago
              </button>
            </div>
          </>
        )}
      </aside>

      {/* Formulario de Checkout */}
      <CheckoutForm 
        isOpen={checkoutOpen} 
        onClose={() => setCheckoutOpen(false)} 
      />
    </>
  )
}
