import { suivreEvenement } from "@/lib/mesure";

/** Les événements GA4 de la page /carte, celle du QR code des cartes de visite. */
export function suivreCarte(evenement: string, params: Record<string, string> = {}): void {
  suivreEvenement(evenement, { source: "carte_de_visite", ...params });
}
