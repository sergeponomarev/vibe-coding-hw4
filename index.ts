// Способ получения заказа — только pickup или courier
type DeliveryMethod = "pickup" | "courier";

// Форма заказа
interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

// Результат расчёта
interface OrderTotals {
  subtotal: number;
  deliveryCost: number;
  urgentCost: number;
  total: number;
}

// Расчёт заказа
function calculateOrder(order: Order): OrderTotals {
  const subtotal = order.price * order.quantity;
  const deliveryCost = order.delivery === "courier" ? 300 : 0;
  const urgentCost = order.urgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgentCost;
  return { subtotal, deliveryCost, urgentCost, total };
}

// Печать заказа (базовая версия — без валидации)
function printOrder(order: Order): void {
  const totals = calculateOrder(order);
  console.log(
    `${order.name} | подытог: ${totals.subtotal} | доставка: ${totals.deliveryCost} | срочность: ${totals.urgentCost} | итого: ${totals.total}`
  );
}

// Два корректных проверочных сценария
const stickerSet: Order = {
  name: "Набор стикеров",
  price: 250,
  quantity: 4,
  delivery: "pickup",
  urgent: false,
};

const tshirt: Order = {
  name: "Футболка",
  price: 1200,
  quantity: 2,
  delivery: "courier",
  urgent: true,
};

printOrder(stickerSet);
printOrder(tshirt);