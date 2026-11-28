import { Component } from '@angular/core';
import { FilhoA } from '../filho-a/filho-a';
import { FilhoB } from '../filho-b/filho-b';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  imports: [FilhoA, FilhoB, RouterModule, CommonModule],
  selector: 'app-hello-world',
  styleUrl: './hello-world.css',
  templateUrl: './hello-world.html',
})
export class HelloWorld {
  textoVaiProFilho: string = '';

  textoVeioDoFilho: string = '';
}
