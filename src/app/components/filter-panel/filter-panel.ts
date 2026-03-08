import { Component, Output, EventEmitter } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter-panel',

  standalone: true,

  imports: [CommonModule, FormsModule],

  templateUrl: './filter-panel.html',
})
export class FilterPanelComponent {
  @Output() filterChange = new EventEmitter<any>();

  filters: any = {
    category: '',

    vegeterian: false,

    nuts: false,

    spiciness: null,
  };

  update() {
    this.filterChange.emit(this.filters);
  }
}
