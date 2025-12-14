import { Component } from '@angular/core';
import { RouterOutlet ,provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'; // cette ligne
import { bootstrapApplication } from '@angular/platform-browser';
import { HomeComponent } from './home/home';
import { ElementService } from './services/element'; // assurer du chemin exact
import { routes } from './app.routes'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
 styleUrls: ['./app.css'] 

})
export class App {}

// ⚙️ Démarrage de l’application avec le HttpClient activé
bootstrapApplication(App, {
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
    provideRouter(routes), 
    ElementService  
    // 🔹 ton service ici
  ]
});
