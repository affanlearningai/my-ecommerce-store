export const WHATSAPP_NUMBER = "923127671112"; // Replace with your business WhatsApp number
export function calculateDeliveryFee(subtotal) {
  return subtotal >= 7000 || subtotal === 0 ? 0 : 250;
}

export function createWhatsAppOrderMessage({ cart, subtotal, deliveryFee, grandTotal, customer }) {
  const orderLines = cart
    .map(
      (item, index) =>
        `${index + 1}. ${item.name}%0A   Size: ${item.size}%0A   Qty: ${item.quantity}%0A   Price: PKR ${(
          item.price * item.quantity
        ).toLocaleString()}`
    )
    .join("%0A%0A");

  return `Hello, I want to place an order.%0A%0AOrder Details:%0A${orderLines}%0A%0ASubtotal: PKR ${subtotal.toLocaleString()}%0ADelivery: ${
    deliveryFee === 0 ? "Free" : `PKR ${deliveryFee.toLocaleString()}`
  }%0ATotal: PKR ${grandTotal.toLocaleString()}%0A%0ACustomer Details:%0AName: ${encodeURIComponent(
    customer.name
  )}%0APhone: ${encodeURIComponent(customer.phone)}%0ACity: ${encodeURIComponent(
    customer.city
  )}%0AAddress: ${encodeURIComponent(customer.address)}%0APayment: ${encodeURIComponent(
    customer.paymentMethod
  )}%0ANotes: ${encodeURIComponent(customer.notes || "None")}`;
}