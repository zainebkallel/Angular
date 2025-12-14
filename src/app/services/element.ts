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

//recupere les elements dans la liste Observable<Element[]


export class ElementService {

  constructor(private http: HttpClient) {}

  getElements(): Observable<Element[]> {
   
    const url = `http://localhost:8080/api/admin`;
    
    return this.http.get<Element[]>(url);
  }
  
 

}


//angular utilise HttpClient pour envoyer une requête GET à Spring Boot