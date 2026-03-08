import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { ApiService } from '../../services/api';

import { DishCardComponent } from '../../components/dish-card/dish-card';

import { FilterPanelComponent } from '../../components/filter-panel/filter-panel';

@Component({
  selector: 'app-menu',

  standalone: true,

  imports: [CommonModule, DishCardComponent, FilterPanelComponent],

  templateUrl: './menu.html',
})
export class MenuComponent implements OnInit {
  dishes: any[] = [];

  filtered: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getProducts().subscribe((data: any) => {
      this.dishes = data;

      this.filtered = data;
    });
  }

  applyFilter(filters: any) {
    this.filtered = this.dishes.filter((d) => {
      // 1. Category check
      if (filters.category && d.categoryId != filters.category) return false;

      // 2. Spelling fix: vegeterian (with an 'e') to match your filter panel
      if (filters.vegeterian && !d.vegeterian) return false;

      // 3. Nuts check
      if (filters.nuts && !d.nuts) return false;

      // 4. Spiciness check
      if (
        filters.spiciness !== null &&
        filters.spiciness !== '' &&
        d.spiciness != filters.spiciness
      )
        return false;

      return true;
    });
  }
}
