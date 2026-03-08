import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cart: any[] = [];

  getCart() {
    return this.cart;
  }

  add(dish: any) {
    const existing = this.cart.find((i) => i.id === dish.id);

    if (existing) {
      existing.quantity++;
    } else {
      this.cart.push({
        ...dish,
        quantity: 1,
      });
    }
  }

  remove(id: number) {
    this.cart = this.cart.filter((i) => i.id !== id);
  }

  increase(item: any) {
    item.quantity++;
  }

  decrease(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
    }
  }

  getTotal() {
    return this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }
}
