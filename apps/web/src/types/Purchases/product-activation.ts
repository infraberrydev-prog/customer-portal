export interface ActivateProductParams {
  productCode: string;
  memberExternalId: string;
}

export interface ActivateProductData {
  purchase: {
    id: number;
    name: string;
    product: {
      id: number;
      name: string;
      image: string;
    }
  }
}
