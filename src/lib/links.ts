import { site } from "@/data/site";

export const telLink = (phone: string = site.phone) =>
  `tel:${phone.replace(/[^+\d]/g, "")}`;

export const whatsappLink = (message: string = site.message, number: string = site.whatsapp) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const directionsLink = ({ latitude, longitude }: { latitude: number; longitude: number }) =>
  `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
