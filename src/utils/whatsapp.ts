import { BRAND_WHATSAPP_NUMBER } from "@/constants";
import { formatPrice } from "./currency";

interface WhatsAppOrderParams {
  productName: string;
  size?: string;
  color?: string;
  quantity?: number;
  price: number;
  productUrl?: string;
  customerNote?: string;
}

/**
 * Generates direct WhatsApp chat URL with prefilled message
 */
export const createWhatsAppOrderUrl = ({
  productName,
  size,
  color,
  quantity = 1,
  price,
  productUrl,
  customerNote,
}: WhatsAppOrderParams): string => {
  const currentUrl = productUrl || (typeof window !== "undefined" ? window.location.href : "");
  const totalPrice = price * quantity;

  const lines = [
    "Hi CLASSIC OUTFIT,",
    "I want to order:",
    `Product: ${productName}`,
    size ? `Size: ${size}` : null,
    color ? `Color: ${color}` : null,
    `Quantity: ${quantity}`,
    `Price: ${formatPrice(totalPrice)}${quantity > 1 ? ` (${formatPrice(price)} x ${quantity})` : ""}`,
    currentUrl ? `Product Link: ${currentUrl}` : null,
    customerNote ? `Note: ${customerNote}` : null,
  ].filter(Boolean);

  const message = lines.join("\n");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND_WHATSAPP_NUMBER}?text=${encoded}`;
};

/**
 * Generates direct WhatsApp general inquiry URL
 */
export const createWhatsAppInquiryUrl = (query?: string): string => {
  const message = query
    ? `Hi CLASSIC OUTFIT, I have a question regarding: ${query}`
    : "Hi CLASSIC OUTFIT, I want to inquire about your collections.";
  return `https://wa.me/${BRAND_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
