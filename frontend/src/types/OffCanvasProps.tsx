import type React from "react";

export type OffCanvasProps = {
    show: boolean;
    onHide: () => void;
    onNewVersion: () => void;
    title?: string;
    children?: React.ReactNode;
    refreshKey?: number; 
}