export interface Item {
  amountTotal: number;
  currency: string;
  lineItems: [
    id: string,
    object: string,
    price: number,
    currency: string,
    quantity: number,
    description: string
  ];
}
