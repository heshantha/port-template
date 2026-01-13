export interface PortItem {
    id: number;
    value: string;
    readOnly: boolean;
    children?: PortItem[];
}

