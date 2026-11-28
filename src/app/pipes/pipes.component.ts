import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-pipes',
  styleUrl: './pipes.component.css',
  templateUrl: './pipes.component.html',
})
export class PipesComponent {

  date: Date = new Date();

  nameText: string = '';

  value: number = 45.50;
  
  pi: number = 3.14159;

  changeName(name: string) {
    this.nameText = name;
  }

}
