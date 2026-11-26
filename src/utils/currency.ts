import { CURRENCY_SYMBOL } from "@/constants";

export const formatPrice = (amount: number): string => {
  return `${CURRENCY_SYMBOL}${amount.toLocaleString("en-BD")}`;
};

export const calculateDiscount = (price: number, oldPrice?: number): number => {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
};
