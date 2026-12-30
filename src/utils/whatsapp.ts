import { STORE_CONFIG } from '../config/store';
import type { CustomerDetails, Product } from '../types/product';
import { formatINR, formatPV } from './pricing';

export interface OrderLine {
  product: Product;
  quantity: number;
}

function appendCustomerSection(lines: string[], customer?: CustomerDetails): void {
  if (!customer) return;
  const entries: string[] = [];
  if (customer.name.trim()) entries.push(`Name: ${customer.name.trim()}`);
  if (customer.phone.trim()) entries.push(`Mobile: ${customer.phone.trim()}`);
  const fullAddr = [customer.address.trim(), customer.cityPincode.trim()].filter(Boolean).join(', ');
  if (fullAddr) entries.push(`Address: ${fullAddr}`);
  if (customer.notes.trim()) entries.push(`Notes: ${customer.notes.trim()}`);
  if (entries.length > 0) {
    lines.push('', '*Customer Details*', ...entries);
  }
}

export function buildSingleProductMessage(
  product: Product,
  quantity = 1,
  customer?: CustomerDetails
): string {
  const qty = Math.max(1, Math.trunc(quantity));
  const mrpTotal = product.mrp * qty;
  const dpTotal = product.dp * qty;
  const savings = Math.max(0, mrpTotal - dpTotal);
  const totalPv = product.pv * qty;

  const lines = [
    `Hello *${STORE_CONFIG.brandName}*,`,
    '',
    'I would like to place an order:',
    '',
    `*${product.name}* (${product.packSize})`,
    `Quantity: ${qty}`,
    `Price: ${formatINR(product.dp)} each (MRP ${formatINR(product.mrp)})`,
    `PV: ${formatPV(totalPv)}`,
    savings > 0 ? `You Save: ${formatINR(savings)}` : '',
    `*Order Total: ${formatINR(dpTotal)}*`,
  ].filter((l) => l !== '');

  appendCustomerSection(lines, customer);

  lines.push('', 'Please confirm availability and delivery details. Thank you!');
  return lines.join('\n');
}

export function buildCartOrderMessage(
  items: OrderLine[],
  customer?: CustomerDetails
): string {
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const mrpTotal = items.reduce((sum, i) => sum + i.product.mrp * i.quantity, 0);
  const grandTotal = items.reduce((sum, i) => sum + i.product.dp * i.quantity, 0);
  const savings = Math.max(0, mrpTotal - grandTotal);
  const totalPv = items.reduce((sum, i) => sum + i.product.pv * i.quantity, 0);

  const itemLines = items.map((item, idx) => {
    const lineTotal = item.product.dp * item.quantity;
    return `${idx + 1}. *${item.product.name}* (${item.product.packSize}) — Qty: ${item.quantity} × ${formatINR(item.product.dp)} = *${formatINR(lineTotal)}*`;
  });

  const lines = [
    `Hello *${STORE_CONFIG.brandName}*,`,
    '',
    'I would like to place a cart order:',
    '',
    '*Items:*',
    ...itemLines,
    '',
    `Total Items: ${totalQty}`,
    `Total MRP: ${formatINR(mrpTotal)}`,
    `Total PV: ${formatPV(totalPv)}`,
    savings > 0 ? `Total Savings: ${formatINR(savings)}` : '',
    `*Grand Total: ${formatINR(grandTotal)}*`,
  ].filter((l) => l !== '');

  appendCustomerSection(lines, customer);

  lines.push('', 'Please confirm my order and share delivery / payment options. Thank you!');
  return lines.join('\n');
}

export function getWhatsAppUrl(message: string): string {
  const digits = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  if (/^\d{10,15}$/.test(digits)) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function openWhatsAppOrder(message: string): string {
  const url = getWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
  return url;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
