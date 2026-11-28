import { Service } from '@angular/core';

@Service()
export class CustomerService {

    private customers = [
        {id: 1, nome: 'Matheus'},
        {id: 2, nome: 'Gabriel'},
        {id: 3, nome: 'Emanuel'},
        {id: 4, nome: 'Felipe'}
    ];

    getCustomers() {
        return this.customers; 
    }

    getById(id: number) {
        let customer = this.customers.find(c => {
            return c.id === id;
        });

        return customer;

    }

}

