import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      customer_name,
      customer_email,
      customer_phone,
      shipping_address,
      total_amount,
      items,
    } = body

    // Validación
    if (!customer_name || !customer_email || !total_amount || !items || items.length === 0) {
      return NextResponse.json(
        { error: 'Faltan datos requeridos' },
        { status: 400 }
      )
    }

    // 1. Crear el pedido
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert([
        {
          customer_name,
          customer_email,
          customer_phone: customer_phone || null,
          shipping_address: shipping_address || null,
          total_amount,
          status: 'pending',
        },
      ])
      .select()
      .single()

    if (orderError) {
      console.error('Error al crear pedido:', orderError)
      return NextResponse.json(
        { error: 'Error al crear el pedido' },
        { status: 500 }
      )
    }

    // 2. Crear los items del pedido
    const orderItems = items.map((item: any) => ({
      order_id: order.id,
      product_id: item.product_id,
      product_name: item.product_name,
      product_price: item.product_price,
      quantity: item.quantity,
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) {
      console.error('Error al crear items del pedido:', itemsError)
      // Intentar eliminar el pedido si falló la creación de items
      await supabase.from('orders').delete().eq('id', order.id)
      return NextResponse.json(
        { error: 'Error al procesar los items del pedido' },
        { status: 500 }
      )
    }

    // 3. Retornar el pedido creado
    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        customer_name: order.customer_name,
        customer_email: order.customer_email,
        total_amount: order.total_amount,
        created_at: order.created_at,
      },
    })

  } catch (error) {
    console.error('Error en API:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// Endpoint GET para obtener pedidos (opcional, para admin)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get('email')

    let query = supabase
      .from('orders')
      .select(`
        *,
        order_items (*)
      `)
      .order('created_at', { ascending: false })

    if (email) {
      query = query.eq('customer_email', email)
    }

    const { data: orders, error } = await query

    if (error) {
      console.error('Error al obtener pedidos:', error)
      return NextResponse.json(
        { error: 'Error al obtener pedidos' },
        { status: 500 }
      )
    }

    return NextResponse.json({ orders })

  } catch (error) {
    console.error('Error en API:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
