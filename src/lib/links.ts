export const formatPhone = (value: string) => value.replace(/^(\+91)(\d{5})(\d{5})$/, "$1 $2 $3");
import { site } from "@/data/site";

export const telLink = (phone: string = site.phone) =>
  `tel:${phone.replace(/[^+\d]/g, "")}`;

export const whatsappLink = (message: string = site.message, number: string = site.whatsapp) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

type Destination = { name?: string; latitude: number; longitude: number; mapsUrl?: string };

export const mapDestination = ({ latitude, longitude }: Destination) => `${latitude},${longitude}`;

export const mapEmbedQuery = (place: Destination) =>
  place.mapsUrl && place.name
    ? encodeURIComponent(`${place.name.toUpperCase()} ${place.latitude},${place.longitude}`)
    : mapDestination(place);

export const directionsLink = (place: Destination) =>
  place.mapsUrl ?? `https://www.google.com/maps/dir/?api=1&destination=${mapDestination(place)}`;
