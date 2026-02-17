"use client"

import Image from "next/image"
import { ShoppingBag } from "lucide-react"
import { useCart, type Product } from "@/components/cart-context"
import { useState } from "react"

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="font-serif text-lg font-semibold text-card-foreground leading-tight">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mt-auto">
          <p className="text-xl font-bold text-foreground">
            {"$"}{product.price.toLocaleString("es-MX")}
          </p>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
              added
                ? "bg-accent text-accent-foreground"
                : "bg-primary text-primary-foreground hover:opacity-90"
            }`}
            aria-label={`Agregar ${product.name} al carrito`}
          >
            <ShoppingBag className="h-4 w-4" />
            {added ? "Agregado" : "Agregar"}
          </button>
        </div>
      </div>
    </article>
  )
}
