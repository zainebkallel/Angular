import { Component , OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Element } from '../services/element';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-don-form',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './don-form.html',
  styleUrls: ['./don-form.css']

})
export class DonForm implements OnInit {
  donType: string = 'argent';
  montant: number = 0;
  description: string = '';
  elementId!: number;
  element: Element | null = null;

  constructor(
    private route: ActivatedRoute, 
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    // Récupère l'id depuis l'URL
    this.elementId = Number(this.route.snapshot.paramMap.get('id'));
  }

  submitDon() {
    const donData = {
      type: this.donType,
      montant: this.montant,
      description: this.description,
    };
    const storedId = localStorage.getItem('donateurId');
    this.http.post(
      `http://localhost:8080/api/donnateurs/${storedId}/dons?elementId=${this.elementId}`,
      donData
    ).subscribe({
      next: () => alert('✅ Don effectué avec succès !'),
      error: (err) => console.error('❌ Erreur lors du don :', err)
    });
  }
}
