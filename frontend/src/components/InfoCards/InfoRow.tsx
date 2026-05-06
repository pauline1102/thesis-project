import type { InfoRowProps } from "../../types/InfoRowProps";

export function InfoRow({ label, value }: InfoRowProps) {
    return (
    <div className="info-row">
        <div className="info-label">{label}</div>
        <div className="info-value">{value}</div>
    </div>
    );
};