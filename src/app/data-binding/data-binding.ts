import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-data-binding',
  styleUrl: './data-binding.css',
  templateUrl: './data-binding.html',
})
export class DataBinding {

  estilizarTitulo = false;

  //botaoClass = 'botao vermelho';
  //ou
  //botaoClass = 'botao verde';
  //ou
  //botaoClass = ['botao', 'vermelho'];
  //ou
  botaoClass = {botao: true, verde: true};
 
  message = 'Meu primeiro Data Binding!';

  imagePath = 'assets/angular.jpg';

  imageWidth = 300;

  isDisabled = true;

  ariaLabel = 'Fechar';

  nomeCliente = '';

  // botaoFechar = `
  // border: 1px solid;
  // border-radius: 45px;
  // padding: 5px;
  // width: 30px;
  // display: flex;
  // justify-content: center;
  // align-items: center
  // `;
//ou
  botaoFechar = {
    border: '1px solid',
    'border-radius': '45px',
    padding: '5px',
    width: '30px',
    display: 'flex',
    'justify-content': 'center',
    'align-items': 'center',
  }

  enableCloseButton() {
this.isDisabled = !this.isDisabled;
}

aplicarEstiloTitulo() {
this.estilizarTitulo = !this.estilizarTitulo;

this.botaoClass = {
  botao: true,
  verde: !this.botaoClass.verde
};

this.imageWidth += 10;

}

}
