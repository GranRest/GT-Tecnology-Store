import { formatCurrency } from "./currency";
import { whatsappNumber } from "./storeConfig";

export function buildCartWhatsAppLink(items) {
  const lines = items.map(
    (item) =>
      `* ${item.name} x${item.quantity} - ${formatCurrency(
        item.price * item.quantity,
      )}`,
  );
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const message = encodeURIComponent(
    `Hola, quiero finalizar este pedido en GT Technology Store.\n\n${lines.join(
      "\n",
    )}\nTotal: ${formatCurrency(
      total,
    )}\n\nMe gustaria confirmar disponibilidad y entrega.`,
  );

  return `https://wa.me/${whatsappNumber}?text=${message}`;
}

export function buildSingleProductWhatsAppLink(product) {
  const message = encodeURIComponent(
    `Hola, quiero comprar este producto de GT Technology Store.\n\n* ${product.name} - ${formatCurrency(
      product.price,
    )}\n\nQuiero confirmar disponibilidad y el siguiente paso para mi pedido.`,
  );

  return `https://wa.me/${whatsappNumber}?text=${message}`;
}
