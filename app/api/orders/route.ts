import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

interface OrderItemInput {
  menuItemId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      items,
      orderType,
      tableNo,
      deliveryAddress,
      tipAmount,
      paymentMethod,
      subtotal,
      taxAmount,
      deliveryFee,
      total,
    } = body as {
      items: OrderItemInput[];
      orderType: string;
      tableNo?: string;
      deliveryAddress?: string;
      tipAmount?: number;
      paymentMethod?: string;
      subtotal: number;
      taxAmount: number;
      deliveryFee: number;
      total: number;
    };

    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        orderType,
        tableNo,
        specialNotes: "",
        paymentMethod,
        subtotal,
        taxAmount,
        deliveryFee,
        tipAmount: tipAmount || 0,
        total,
        status: "pending",
        paymentStatus: "pending",
        items: {
          create: items.map((item) => ({
            menuItemId: item.menuItemId,
            name: item.name,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.totalPrice,
            notes: item.notes,
          })),
        },
        ...(deliveryAddress && {
          address: {
            create: {
              userId: session.user.id,
              label: "Delivery Address",
              street: deliveryAddress,
              city: "",
              state: "",
              zipCode: "",
              isDefault: false,
            },
          },
        }),
      },
      include: {
        items: true,
        address: true,
      },
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const orders = await prisma.order.findMany({
      where: { userId: session.user.id },
      include: {
        items: true,
        address: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(orders);
  } catch (error) {
    console.error("Orders fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}
