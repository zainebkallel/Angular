import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ElementService, Element } from '../services/element';
import { ElementCard } from '../element-card/element-card';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,ElementCard],
  templateUrl: './home.html',
   styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  // c un tableau de Element
  elements: Element[] = [];
  
  constructor(private elementService: ElementService) {}

  ngOnInit(): void {
    this.elementService.getElements().subscribe({
      next: (data) => this.elements = data,   // data = le tableau Element[] que Spring Boot retourne et stocker dans elements
      error: (err) => console.error('Erreur chargement des éléments :', err)
    });
  }
}
