export interface OrderItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
}

export interface Order {
    id: string;
    date: string;
    status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
    total: number;
    items: OrderItem[];
    shippingAddress: {
        firstName: string;
        lastName: string;
        email: string;
        address: string;
        city: string;
        zipCode: string;
    };
}
