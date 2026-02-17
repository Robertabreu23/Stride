"use client"

import { useState } from "react"
import { ProductCard } from "@/components/product-card"
import type { Product } from "@/components/cart-context"

const products: Product[] = [
  {
    id: 1,
    name: "Air Velocity Pro",
    price: 2899,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    category: "Running",
  },
  {
    id: 2,
    name: "Ocean Drift X",
    price: 3199,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500",
    category: "Running",
  },
  {
    id: 3,
    name: "Blaze Runner Elite",
    price: 2599,
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500",
    category: "Deportivo",
  },
  {
    id: 4,
    name: "Shadow Classic",
    price: 3499,
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500",
    category: "Casual",
  },
  {
    id: 5,
    name: "Retro Mint Edition",
    price: 2299,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500",
    category: "Casual",
  },
  {
    id: 6,
    name: "Storm Breaker GT",
    price: 3799,
    image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=500",
    category: "Deportivo",
  },
]


const categories = ["Todos", "Running", "Casual", "Deportivo"]

export function ProductGrid() {
  const [filter, setFilter] = useState("Todos")

  const filtered =
    filter === "Todos"
      ? products
      : products.filter((p) => p.category === filter)

  return (
    <section id="productos" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
            Nuestra coleccion
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
            Cada par esta disenado para quienes buscan lo mejor en estilo y rendimiento.
          </p>
        </div>

        <div id="categorias" className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                filter === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
