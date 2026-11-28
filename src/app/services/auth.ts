import { Service } from '@angular/core';

@Service()
export class Auth {

    update(acesso: boolean) {
        sessionStorage.setItem('podeAcessar', acesso.toString());
    }

    podeAcessar(): boolean {
        let podeAcessarString = sessionStorage.getItem('podeAcessar');

        if (!podeAcessarString) {
            return false;
        }

        return JSON.parse(podeAcessarString);

    }

}
