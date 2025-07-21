import { db } from "@qco/db";
import { orders } from "@qco/db/schema";
import { eq } from "@qco/db";

export async function testOrderLookup() {
    const orderId = "yy6hcu6an3d5q47g32pp7jrw";

    try {
        console.log("🔍 Тестирование поиска заказа...");

        // Проверяем подключение к БД
        console.log("📡 Проверка подключения к базе данных...");

        // Получаем заказ
        const order = await db.query.orders.findFirst({
            where: eq(orders.id, orderId),
        });

        if (order) {
            console.log("✅ Заказ найден!");
            console.log({
                id: order.id,
                orderNumber: order.orderNumber,
                status: order.status,
                totalAmount: order.totalAmount,
                createdAt: order.createdAt,
            });
        } else {
            console.log("❌ Заказ не найден");

            // Проверяем все заказы
            const allOrders = await db.query.orders.findMany({
                limit: 10,
                orderBy: (orders, { desc }) => [desc(orders.createdAt)],
            });

            console.log(`📋 Найдено заказов в базе: ${allOrders.length}`);
            allOrders.forEach((o, index) => {
                console.log(`${index + 1}. ID: ${o.id}, Number: ${o.orderNumber}, Status: ${o.status}`);
            });
        }
    } catch (error) {
        console.error("❌ Ошибка:", error);
    }
} 