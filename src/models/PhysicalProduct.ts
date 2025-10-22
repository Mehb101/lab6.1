import Product from './product';

// Class for physical products
export default class PhysicalProduct extends Product {
  weight: number;

  constructor(sku: string, name: string, price: number, weight: number) {
    super(sku, name, price);
    this.weight = weight;
  }

  
  getPriceWithTax() {
    return this.price * (1 + 0.1);
  }


  get weightInKilos() {
    return `${this.weight / 2.205} kg`;
  }
}

