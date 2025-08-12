export const today = (): Date => {
    const now = new Date();
    const result = new Date(now);

    if (now.getHours() >= 19) {
        result.setDate(result.getDate() + 1);
        result.setHours(8, 0, 0, 0);
    } else {
        result.setMinutes(0, 0, 0);
    }

    return result;
}

export const plusDays = (date: Date, days: number): Date => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
};

export const plusHours = (date: Date, hours: number): Date => {
    const result = new Date(date);
    result.setHours(result.getHours() + hours);
    return result;
};

export const formattedDate = new Intl.DateTimeFormat("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

export const formattedHours = new Intl.DateTimeFormat("it-IT", {
    hour: "2-digit",
    minute: "2-digit"
});

export const capitalize = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

export const formatDateForInput = (date: Date): string => {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, "0"); // mese da 1 a 12
    const day = date.getDate().toString().padStart(2, "0");
    return `${year}-${month}-${day}`;
}