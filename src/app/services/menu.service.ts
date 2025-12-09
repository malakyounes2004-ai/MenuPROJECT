import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MenuItem {
  id?: number;
  name: string;
  price: number;
  description: string;
  image?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private apiUrl = 'http://localhost/foodie-api';

  constructor(private http: HttpClient) {}

  addMenuItem(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/add-menu-item.php`, formData);
  }

  getMenuItems(): Observable<MenuItem[]> {
    return this.http.get<MenuItem[]>(`${this.apiUrl}/get-menu-items.php`);
  }

  updateMenuItem(id: number, formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/update-menu-item.php?id=${id}`, formData);
  }

  deleteMenuItem(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete-menu-item.php?id=${id}`);
  }
}
