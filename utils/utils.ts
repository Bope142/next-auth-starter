export function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return "N/A";

  // Gérer le format "YYYY:MM:DD HH:MM:SS"
  let date: Date;
  if (/^\d{4}:\d{2}:\d{2} \d{2}:\d{2}:\d{2}$/.test(dateString)) {
    // Remplacer les ":" par "-" pour la date, puis " " par "T"
    // "2024:06:10 15:30:00" => "2024-06-10T15:30:00"
    const [datePart, timePart] = dateString.split(" ");
    const normalizedDate = datePart.replace(/:/g, "-") + "T" + timePart;
    date = new Date(normalizedDate);
  } else {
    date = new Date(dateString);
  }

  if (isNaN(date.getTime())) {
    return "Date invalide";
  }

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formatte une date en plusieurs styles français.
 * @param dateString La date à formater
 * @param options
 *    - style: "court" | "long" | "complet"
 *      - "court": 10/10/2023 14:20
 *      - "long": 10 octobre 2023 à 14:20
 *      - "complet": vendredi 10 octobre 2023 à 14:20
 *    - showTime: boolean (défaut: true)
 */
export function formatDateTime(
  dateString: string | null | undefined,
  options?: {
    style?: "court" | "long" | "complet";
    showTime?: boolean;
  }
): string {
  if (!dateString) return "N/A";

  let date: Date;
  // Gérer le format "YYYY:MM:DD HH:MM:SS"
  if (/^\d{4}:\d{2}:\d{2} \d{2}:\d{2}:\d{2}$/.test(dateString)) {
    const [datePart, timePart] = dateString.split(" ");
    const normalizedDate = datePart.replace(/:/g, "-") + "T" + timePart;
    date = new Date(normalizedDate);
  } else {
    date = new Date(dateString);
  }

  if (isNaN(date.getTime())) {
    return "Date invalide";
  }

  const style = options?.style || "court";
  const showTime = options?.showTime !== false;

  if (style === "court") {
    // 10/10/2023 14:20
    const datePart = date.toLocaleDateString("fr-FR");
    const timePart = showTime
      ? " " +
        date
          .toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
          .replace(":", "h")
      : "";
    return datePart + timePart;
  }

  if (style === "long") {
    // 10 octobre 2023 à 14:20
    const datePart = date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    const timePart = showTime
      ? " à " +
        date
          .toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
          .replace(":", "h")
      : "";
    return datePart + timePart;
  }

  if (style === "complet") {
    // vendredi 10 octobre 2023 à 14:20
    const datePart = date.toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    const timePart = showTime
      ? " à " +
        date
          .toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
          .replace(":", "h")
      : "";
    return datePart.charAt(0).toUpperCase() + datePart.slice(1) + timePart;
  }

  // fallback
  return date.toLocaleString("fr-FR");
}

/**
 * Returns a URL for a generated avatar image based on the provided name.
 * Uses the ui-avatars.com service to create an avatar with the initials of the name.
 * The avatar has a random background color, white text, and a size of 40x40 pixels.
 *
 * @param name - The name to generate the avatar from.
 * @returns The URL of the generated avatar image.
 */
export const getAvatarUrl = (name: string) => {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name
  )}&background=random&color=fff&size=40`;
};
