import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Don {
  id?: number;
  typeDon: string;
  montant?: number;
  dateDon?: string;
  description?: string;
  donateurId?: number;
  elementId?: number;
}

@Injectable({
  providedIn: 'root'
})


export class Donservice {

  constructor(private http: HttpClient) {}
  
  // dons pour un donateur 
  getDonsByDonateur(): Observable<Don[]> {
    const donateurId = localStorage.getItem('donateurId');

    if (!donateurId) {
      throw new Error("Aucun donateur connecté !");
    }
    return this.http.get<Don[]>(`http://localhost:8080/api/donnateurs/${donateurId}/dons`);
  }
   
 // charger tous les dons de tt les donateurs
  getDons() : Observable<Don[]> {
     return this.http.get<Don[]>(`http://localhost:8080/api/admin/dons`);
  }

  //supprimer un don  
   deleteDon(donId: number): Observable<void> {
    const donateurId = localStorage.getItem('donateurId');
    if (!donateurId) {
      throw new Error("Aucun donateur connecté !");
    }

    return this.http.delete<void>(
      `http://localhost:8080/api/donnateurs/${donateurId}/dons/${donId}`
    );
  }
  
  //changer le staut de don 
  confirmerDon(donId: number) : Observable<void>  {

       return this.http.put<void>(
        `http://localhost:8080/api/admin/${donId}/confirmer`,
        {}
      ); 
  }
}
