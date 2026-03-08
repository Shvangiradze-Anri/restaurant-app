import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private url = 'https://restaurant.stepprojects.ge/api/Products/GetAll';

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get(this.url);
  }
}
