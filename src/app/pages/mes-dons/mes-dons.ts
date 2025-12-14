import { Component,OnInit  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Donservice , Don } from '../../services/donservice';

import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-mes-dons', 
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './mes-dons.html',
  styleUrl: './mes-dons.css',
})

export class MesDons implements OnInit {

  dons: Don[] = [];
  message: string = '';

  constructor(private donService: Donservice) {}

  ngOnInit(): void {
    this.donService.getDonsByDonateur().subscribe({
      next: (data) => this.dons = data,
      error: (err) => {
        console.error('Erreur chargement des dons :', err);
        this.message = 'Impossible de charger vos dons.';
      }
    });

    
  }
  
  loadDons() {
  this.donService.getDonsByDonateur().subscribe({
    next: (data) => this.dons = data,
    error: () => this.message = 'Erreur chargement'
  });
}

}
