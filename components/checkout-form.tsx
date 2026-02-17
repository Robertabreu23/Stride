"use client"

import { useState } from "react"
import { useCart } from "@/components/cart-context"
import { X, Loader2, CheckCircle2 } from "lucide-react"

interface CheckoutFormProps {
  isOpen: boolean
  onClose: () => void
}

export function CheckoutForm({ isOpen, onClose }: CheckoutFormProps) {
  const { items, totalPrice } = useCart()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const [formData, setFormData] = useState({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    shipping_address: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      // Validación básica
      if (!formData.customer_name || !formData.customer_email) {
        throw new Error("Por favor completa todos los campos requeridos")
      }

      if (items.length === 0) {
        throw new Error("Tu carrito está vacío")
      }

      // Enviar pedido a la API
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          total_amount: totalPrice,
          items: items.map(item => ({
            product_id: item.id,
            product_name: item.name,
            product_price: item.price,
            quantity: item.quantity,
          })),
        }),
      })

      if (!response.ok) {
        throw new Error("Error al procesar el pedido")
      }

      const data = await response.json()
      console.log("Pedido creado:", data)

      // Mostrar éxito
      setSuccess(true)
      
      // Resetear formulario después de 3 segundos
      setTimeout(() => {
        setFormData({
          customer_name: "",
          customer_email: "",
          customer_phone: "",
          shipping_address: "",
        })
        setSuccess(false)
        onClose()
      }, 3000)

    } catch (err: any) {
      setError(err.message || "Error al procesar el pedido")
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-card p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl font-bold text-card-foreground">
            Finalizar Pedido
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-muted-foreground hover:bg-secondary transition-colors"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {success ? (
          <div className="flex flex-col items-center justify-center gap-4 py-8">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">
              ¡Pedido registrado con éxito!
            </h3>
            <p className="text-center text-muted-foreground">
              Te enviaremos un correo de confirmación a {formData.customer_email}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Resumen del pedido */}
            <div className="rounded-lg border border-border bg-secondary/50 p-4">
              <p className="text-sm font-medium text-muted-foreground mb-2">
                Resumen del pedido
              </p>
              <div className="space-y-1">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-foreground">
                      {item.name} x{item.quantity}
                    </span>
                    <span className="font-medium text-foreground">
                      ${(item.price * item.quantity).toLocaleString("es-MX")}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-border flex justify-between">
                <span className="font-semibold text-foreground">Total</span>
                <span className="text-xl font-bold text-foreground">
                  ${totalPrice.toLocaleString("es-MX")}
                </span>
              </div>
            </div>

            {/* Formulario */}
            <div className="space-y-4">
              <div>
                <label htmlFor="customer_name" className="block text-sm font-medium text-foreground mb-1">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="customer_name"
                  name="customer_name"
                  value={formData.customer_name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Juan Pérez"
                />
              </div>

              <div>
                <label htmlFor="customer_email" className="block text-sm font-medium text-foreground mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  id="customer_email"
                  name="customer_email"
                  value={formData.customer_email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="juan@ejemplo.com"
                />
              </div>

              <div>
                <label htmlFor="customer_phone" className="block text-sm font-medium text-foreground mb-1">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="customer_phone"
                  name="customer_phone"
                  value={formData.customer_phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="(809) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="shipping_address" className="block text-sm font-medium text-foreground mb-1">
                  Dirección de envío
                </label>
                <textarea
                  id="shipping_address"
                  name="shipping_address"
                  value={formData.shipping_address}
                  onChange={handleChange}
                  rows={3}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  placeholder="Calle Principal #123, Santo Domingo"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Procesando...
                </>
              ) : (
                "Confirmar Pedido"
              )}
            </button>
          </form>
        )}
      </div>
    </>
  )
}
