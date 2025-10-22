import Product from './product';

export default class DigitalProduct extends Product {
  private fileSize: number; 

  constructor(sku: string, name: string, price: number, fileSize: number) {
    super(sku, name, price);
    this.fileSize = fileSize;
  }

  
  getPriceWithTax(): number {
    return this.price;
  }

  get formattedFileSize(): string {
    return `${this.fileSize} MB`;
  }
}
