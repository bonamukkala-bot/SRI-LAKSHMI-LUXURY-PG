export const formatPhone = (value: string) => value.replace(/^(\+91)(\d{5})(\d{5})$/, "$1 $2 $3");
import { site } from "@/data/site";

export const telLink = (phone: string = site.phone) =>
  `tel:${phone.replace(/[^+\d]/g, "")}`;

export const whatsappLink = (message: string = site.message, number: string = site.whatsapp) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

type Destination = { latitude: number; longitude: number };

export const mapDestination = ({ latitude, longitude }: Destination) => `${latitude},${longitude}`;

export const directionsLink = (place: Destination) =>
  `https://www.google.com/maps/dir/?api=1&destination=${mapDestination(place)}`;
