export type InfoModalProps = {
    id: string;
    onHide: () => void;
    show: boolean;
    size: "sm" | "lg" | "xl" | undefined
}