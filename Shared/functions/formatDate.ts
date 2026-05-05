const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * Formats the date to a string of the first in the given month and year with the month written out
 * @param date The date to format
 * @returns The string with the format '01 month YYYY'
 */
export function format01Date(date: Date | string) {
    const d = typeof date === "string" ? new Date(date) : date;

    return `01 ${month[d.getMonth()]} ${d.getFullYear()}`;
}

/**
 * Formats the date to a string with the month explicitly written 
 * @param date The date to format
 * @returns The date string with the format 'DD month YYYY'
 */
export function formatFullDate(date: Date | string) {
    const d = typeof date === "string" ? new Date(date) : date;

    const day = String(d.getDate()).padStart(2, "0");

    return `${day} ${month[d.getMonth()]} ${d.getFullYear()}`;
}

/**
 * Format dates for backend readability
 * @param date The date to format
 * @returns The formatted date ('yyyy-mm-dd')
 */
export function formatDateToBackend(date: Date | string): string {
    const d = typeof date === "string" ? new Date(date) : date;

    return d.toLocaleDateString('en-CA');
}
