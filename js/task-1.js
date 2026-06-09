const customer = {
  username: "Mango",
  balance: 24000,
  discount: 0.1,
  orders: ["Burger", "Pizza", "Salad"],

  // Change code below this line
  getBalance() {
    return this.balance; // this eklendi
  },
  getDiscount() {
    return this.discount; // this eklendi
  },
  setDiscount(value) {
    this.discount = value; // this eklendi
  },
  getOrders() {
    return this.orders; // this eklendi
  },
  addOrder(cost, order) {
    // balance ve discount için this kullanıldı
    this.balance -= cost - cost * this.discount;
    this.orders.push(order); // orders için this kullanıldı
  },
  // Change code above this line
};

// Testler
customer.setDiscount(0.15);
console.log(customer.getDiscount()); // 0.15
customer.addOrder(5000, "Steak");
console.log(customer.getBalance()); // 19750
console.log(customer.getOrders()); // ["Burger", "Pizza", "Salad", "Steak"]
