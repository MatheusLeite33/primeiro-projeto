import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { DataBinding } from './data-binding/data-binding';
import { Auth } from './services/auth';

@Component({
  imports: [RouterOutlet, RouterModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  constructor(private authService: Auth) {

  }
  
  podeAcessar: boolean = false;

  ngOnInit() {
    this.podeAcessar = this.authService.podeAcessar();
  }

  alterarAcesso(e: any) {
    this.authService.update(e.target.checked);
  }

}
