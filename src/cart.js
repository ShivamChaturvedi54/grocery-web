export class Cart {
  constructor() {
    this.items = [];
    this.total = 0;
    this.init();
  }

  init() {
    const savedCart = localStorage.getItem('greenGroceryCart');
    if (savedCart) {
      this.items = JSON.parse(savedCart);
      this.calculateTotal();
    }
  }

  save() {
    localStorage.setItem('greenGroceryCart', JSON.stringify(this.items));
  }

  addItem(product) {
    const existing = this.items.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }
    this.calculateTotal();
    this.save();
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.calculateTotal();
    this.save();
  }

  updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }
    const item = this.items.find(item => item.id === productId);
    if (item) {
      item.quantity = quantity;
      this.calculateTotal();
      this.save();
    }
  }

  calculateTotal() {
    this.total = this.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }

  getCartCount() {
    return this.items.reduce((acc, item) => acc + item.quantity, 0);
  }

  clear() {
    this.items = [];
    this.calculateTotal();
    this.save();
  }
}
