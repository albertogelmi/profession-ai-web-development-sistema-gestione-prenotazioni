export interface Room {
    readonly id: number;
    name: string;
    capacity: number;
    description: string;
    price: number;
    services: string[];
}