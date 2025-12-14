import { Component, Input, Output, EventEmitter, output } from '@angular/core';
import { CommonModule} from '@angular/common'; // ✅ ajouter UpperCasePipe
import { Router } from '@angular/router';
import { Donservice } from '../services/donservice';

export interface Don {
  id?: number;
  typeDon: string;
  montant?: number;
  dateDon?: string;
  description?: string;
  donateurId?: number;
  elementId?: number;
}

@Component({
  selector: 'app-don-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './don-card.html',
  styleUrls: ['./don-card.css']
})
export class DonCardComponent {
  @Input() don!: Don;       //Parent → Enfant
  @Output() deleted = new EventEmitter<void>();    // Enfant  → Parent 

  @Output() confirmed = new EventEmitter<void>();

  constructor(private donService: Donservice) {}

  deleteDon() {
    if (!this.don.id) return;

    if (!confirm('Voulez-vous vraiment supprimer ce don ?')) return;

    this.donService.deleteDon(this.don.id).subscribe({
      next: () => {
        alert('Don supprimé ✅');
        this.deleted.emit(); // 🔥 prévenir le parent
      },
      error: () => {
        alert('Erreur suppression ❌');
      }
    });
  }

 

  
}
