import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-dish-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dish-card.html',
  styleUrls: ['./dish-card.css'],
})
export class DishCardComponent {
  @Input() dish: any;

  constructor(private cart: CartService) {}

  addToCart() {
    this.cart.add(this.dish);
  }
}
