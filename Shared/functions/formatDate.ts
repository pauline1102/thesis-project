const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * Formats the date to a string of the first in the given month and year with the month written out
 * @param date The date to format
 * @returns The string with the format '01 month YYYY'
 */
export function format01Date(date: Date | string) {
    if(typeof(date) === "string"){
        const datedate = new Date(date);
        return `01 ${month[datedate.getMonth()]} ${datedate.getFullYear()}`;
    }
    return `01 ${month[date.getMonth()]} ${date.getFullYear()}`;
}

/**
 * Formats the date to a string with the month explicitly written 
 * @param date The date to format
 * @returns The date string with the format 'DD month YYYY'
 */
export function formatFullDate(date: Date | string) {
    if(typeof(date) === "string"){
        const datedate = new Date(date);
        return `${datedate.getDate()} ${month[datedate.getMonth()]} ${datedate.getFullYear()}`;
    } else {
        return `${date.getDate()} ${month[date.getMonth()]} ${date.getFullYear()}`;
    }
}

/**
 * Format dates for backend readability
 * @param date The date to format
 * @returns The formatted date ('yyyy-mm-dd')
 */
export function formatDateToBackend(date: Date | string): string {
    if(typeof(date) === "string"){
        const x = new Date(date);
        return x.toLocaleDateString('en-CA');
    }
    
    return date.toLocaleDateString('en-CA');
}
