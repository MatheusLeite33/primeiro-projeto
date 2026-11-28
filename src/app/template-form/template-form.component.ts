import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Customer } from '../models/customer';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-template-form',
  styleUrl: './template-form.component.css',
  templateUrl: './template-form.component.html',
})
export class TemplateFormComponent {

  model = new Customer(null, '', '');

  generos = ['Masculino', 'Feminino', 'Prefiro não informar'];

  submitted = false;

  onSubmit() {

    this.submitted = true;

    console.warn(this.model)

  }

}
