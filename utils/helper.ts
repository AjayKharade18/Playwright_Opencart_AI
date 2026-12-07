export class Helper {
  static convertPriceToNumber(price: string): number {
    const cleaned = price.replace(/[^\d.]/g, '');
    return Number(cleaned);
  }

  static getProductDetails() {
    return {
      productName: 'MacBook',
      productQuantity: '1',
      totalPrice: '$602.00',
    };
  }

  static getLoginDetails() {
    return {
      email: 'ajay@test.com',
      password: 'test@123',
    };
  }
}