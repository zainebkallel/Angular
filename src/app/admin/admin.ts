import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ElementService, Element } from '../services/element';  
import { Donservice, Don } from '../services/donservice';


@Component({
  selector: 'app-admin',
  imports: [CommonModule] ,
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})

export class Admin implements OnInit {
  // c un tableau de Element
  elements: Element[] = [];
  dons : Don[]=[] ;
  constructor(private elementService: ElementService , private Donservice : Donservice) {}


  ngOnInit(): void {
   this.loadDons();
   this.loadElements();
  }
    
  loadElements() {
    this.elementService.getElements().subscribe({
      next: data => this.elements = data,
      error: err => console.error(err)
    });
  }

  loadDons() {
    this.Donservice.getDons().subscribe({
      next: data => this.dons = data,
      error: err => console.error(err)
    });
  }


  //confirmer du bouton  
   confirmer(id: number) {
    this.Donservice.confirmerDon(id).subscribe(() => {
    this.loadDons();
  });
}





}
