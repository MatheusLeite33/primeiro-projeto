import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // 1. Importa o CommonModule
import { CustomerService } from '../services/customer';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule], // 2. Adiciona aqui dentro
  styleUrl: './customer-list.css',
  templateUrl: './customer-list.html',
})
export class CustomerList implements OnInit {

  constructor(private customerService: CustomerService){
    
  }

  customers: any;

  ngOnInit() {
    
    this.customers = this.customerService.getCustomers();
  }

}