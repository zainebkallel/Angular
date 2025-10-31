import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Element {
  id: number;
  nom: string;
  description: string;
  imageUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ElementService {
  private apiUrl = 'http://localhost:8080/api/donnateurs/1'; // exemple : donnateur ID = 1

  constructor(private http: HttpClient) {}

  getElements(): Observable<Element[]> {
    return this.http.get<Element[]>(this.apiUrl);
  }
}
