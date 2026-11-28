import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-directives',
  styleUrl: './directives.css',
  templateUrl: './directives.html',
})
export class Directives {


  classeBotaoVerde = 'botao verde';
classeBoatoVermelho = 'botao vermelho';

aplicarEstiloVerde = false;
estilosParagrafo = {'font-size': '14px', 'font-style': 'italic'}
name = '';

camposVisiveis = true;
clientes = [
  {nome: 'Matheus'},
  {nome: 'Gabriel'},
  {nome: 'Emanuel'},
  {nome: 'Felipe'}
];

  aplicarEstilos() {
    this.aplicarEstiloVerde = !this.aplicarEstiloVerde;

  }

   alterarParaMaiusculo($event: string) {
    this.name = $event.toUpperCase();

}

  esconderCampos() {
    this.camposVisiveis = !this.camposVisiveis;
}


}
