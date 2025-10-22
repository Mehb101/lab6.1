import PhysicalProduct from './models/PhysicalProduct';
import DigitalProduct from './models/DigitalProduct';
import { calculateTax } from './utils/taxCalculator';


const laptop = new PhysicalProduct('P001', 'Laptop', 1200, 2.5);
const ebook = new DigitalProduct('D001', 'E-Book', 15, 5);

const inventory = [laptop, ebook];


inventory.forEach(product => {
  console.log(product.displayDetails());
  console.log('Final Price (with tax): $' + calculateTax(product).toFixed(2));

  
  if (product instanceof PhysicalProduct) {
    console.log('Weight:', product.weightInKilos);
  } else if (product instanceof DigitalProduct) {
    console.log('File Size:', product.formattedFileSize);
  }

  console.log('----------------------------');
});
