export interface IRow {
    id: string;
    space: string;
    dep: string;
    [key: string]: string | undefined;
}
