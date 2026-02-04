import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ListResponse } from './models/ListResponse';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  quantity: number;
  lowStockThreshold: number;

}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  /**
   *
   */
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }
  // private products: Product[] = [
  //   { id: 1, name: 'Product A', price: 100, description: 'Description A' },
  //   { id: 2, name: 'Product B', price: 200, description: 'Description B' },
  //   { id: 3, name: 'Product C', price: 300, description: 'Description C' },
  //   { id: 4, name: 'Product D', price: 400, description: 'Description D' },
  //   { id: 5, name: 'Product E', price: 500, description: 'Description E' },
  //   { id: 6, name: 'Product F', price: 600, description: 'Description F' },
  //   { id: 7, name: 'Product G', price: 700, description: 'Description G' },
  // ];
  private nextId = 8;



  getProducts(page: number = 1, pageSize: number = 5): Observable<ListResponse<Product>> {
    //const startIndex = (page - 1) * pageSize;
    //const items = this.products.slice(startIndex, startIndex + pageSize);
    //return //{ items, total: this.products.length };
    return this.http.get<ListResponse<Product>>(`${this.baseUrl}/Products?Page=${page}&PageSize=${pageSize}`);
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/products/${id}`);
    //return this.products.find(p => p.id === id);
  }

  addProduct(product: Omit<Product, 'id'>): Observable<Product> {
    debugger
    return this.http.post<Product>(`${this.baseUrl}/products`, product);
  }

  updateProduct(product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/products`, product);
  }

  deleteProduct(id: number): Observable<Product> {
    return this.http.delete<Product>(`${this.baseUrl}/products/${id}`);
  }
}
