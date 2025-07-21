import { db } from "@qco/db";
import { orders } from "@qco/db/schema";
import { eq } from "@qco/db";

export async function debugOrder(orderId: string) {
    try {
        console.log(`🔍 Поиск заказа с ID: ${orderId}`);

        // Проверяем заказ в таблице orders
        const order = await db.query.orders.findFirst({
            where: eq(orders.id, orderId),
        });

        if (order) {
            console.log("✅ Заказ найден в базе данных:");
            console.log({
                id: order.id,
                orderNumber: order.orderNumber,
                status: order.status,
                customerId: order.customerId,
                totalAmount: order.totalAmount,
                createdAt: order.createdAt,
            });
        } else {
            console.log("❌ Заказ НЕ найден в базе данных");

            // Проверяем все заказы для отладки
            const allOrders = await db.query.orders.findMany({
                limit: 5,
                orderBy: (orders, { desc }) => [desc(orders.createdAt)],
            });

            console.log("📋 Последние 5 заказов:");
            allOrders.forEach((o, index) => {
                console.log(`${index + 1}. ID: ${o.id}, Number: ${o.orderNumber}, Status: ${o.status}`);
            });
        }
    } catch (error) {
        console.error("❌ Ошибка при поиске заказа:", error);
    }
} 