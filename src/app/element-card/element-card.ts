import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Element } from '../services/element';
import { DonForm } from '../don-form/don-form';
import { Router } from '@angular/router';



@Component({
  selector: 'app-element-card',
  standalone: true ,
  imports: [CommonModule,DonForm],
  templateUrl: './element-card.html',
  styleUrl: './element-card.css',
})
export class ElementCard {
 @Input() element!: Element;   // recevoir l'élément du parent
   constructor(private router: Router) {}
    goToDon() {
    this.router.navigate(['/don', this.element.id]);
  }

}
