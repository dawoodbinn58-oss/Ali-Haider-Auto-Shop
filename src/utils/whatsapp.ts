import { BUSINESS_INFO } from '../data/business';
import type { CartItem, Product } from '../types';

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_INFO.whatsapp.intl}?text=${encoded}`;
}

export function buildProductOrderWhatsAppUrl(
  product: Product,
  quantity = 1,
  selectedMaterial?: string,
  selectedColor?: string,
  carModel?: string,
): string {
  const total = product.pricePKR * quantity;
  const lines = [
    `Assalam-o-Alaikum *${BUSINESS_INFO.name}*,`,
    `I would like to place an order / inquire about the following item:`,
    ``,
    `*Product:* ${product.name}`,
    `*SKU:* ${product.sku}`,
    `*Quantity:* ${quantity}`,
    `*Sample Unit Price:* ${formatPKR(product.pricePKR)}`,
    `*Estimated Total:* ${formatPKR(total)}`,
  ];

  if (selectedMaterial) {
    lines.push(`*Preferred Material:* ${selectedMaterial}`);
  }
  if (selectedColor) {
    lines.push(`*Color / Trim:* ${selectedColor}`);
  }
  if (carModel && carModel.trim()) {
    lines.push(`*Car Model:* ${carModel.trim()}`);
  }

  lines.push(``);
  lines.push(`*Customer Order Request:* Please confirm availability, exact final price, and fitting schedule in Multan.`);

  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildCartOrderWhatsAppUrl(items: CartItem[], subtotal: number): string {
  const lines = [
    `Assalam-o-Alaikum *${BUSINESS_INFO.name}*,`,
    `I would like to order the following items from my cart:`,
    ``,
  ];

  items.forEach((item, index) => {
    const lineTotal = item.product.pricePKR * item.quantity;
    lines.push(
      `${index + 1}. *${item.product.name}* (${item.selectedMaterial}${item.selectedColor ? ` / ${item.selectedColor}` : ''}) — Qty: ${item.quantity} × ${formatPKR(item.product.pricePKR)} = ${formatPKR(lineTotal)}`,
    );
  });

  lines.push(``);
  lines.push(`*Estimated Subtotal (Sample Prices):* ${formatPKR(subtotal)}`);
  lines.push(`*Customer Order Request:* Please confirm stock, final pricing, and installation/delivery details.`);

  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildGeneralWhatsAppUrl(customTopic?: string): string {
  const message = customTopic
    ? `Assalam-o-Alaikum *${BUSINESS_INFO.name}*, ${customTopic}`
    : `Assalam-o-Alaikum *${BUSINESS_INFO.name}*, I would like information about your car seat covers and car poshish services in Multan.`;
  return buildWhatsAppUrl(message);
}
