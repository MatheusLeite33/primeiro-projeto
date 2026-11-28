//"Aqui mostro a criação de funções utilitárias e manipulação de objetos literais.
//  Uso Math.random() junto com o operador ternário para gerar fluxos condicionais dinâmicos,
//  validando caminhos alternativos no código através de estruturas if/else."

import { helloWord } from "./hello";
import { RandomNumbers, pi, returnPI, phi } from "./math";

function calcularArea () {
    const obj = {width:10, heigth:30};

    const area = obj.width * obj.heigth;

    return area;
}

function usuario() {
    const usuario = {
        nome: "Matheus",
        idade: 27
    }
    
}

function calculo() {
    return Math.random() < 5;
}

function validacao() {
    const valor = Math.random() < 0.5 ? 'a' : 'b';

    if (valor === 'a') {
        //...

    } else if (valor === 'b') {
        //...
    }
}

//"Este bloco demonstra a principal vantagem do TypeScript: a segurança de tipos estáticos
//  (type safety). A função exige parâmetros explícitos do tipo string
//  e assegura que o retorno também será uma string.
//  Também utilizo template strings para interpolar variáveis de forma limpa e legível."

function exibirMensagem(pessoa: string, data: string): string {

    console.log(`Olá ${pessoa}, hoje é ${data}`);

    return 'Teste';

}

exibirMensagem('Matheus', '04/11/2026');

//"Abordo aqui a tipagem estática versus inferência.
//  O TypeScript consegue deduzir o tipo quando ele é óbvio (inferência),
//  mas podemos declará-lo explicitamente para evitar bugs. 
// O tipo any é usado de forma consciente quando precisamos flexibilizar 
// a checagem de tipos temporariamente."

let mensagem: string = 'hello world';

let mensagem2 = 'hello world';

let number1: number = 3.3;

let number2 = 4;

let obj:any = {x: 0};

let isTrue: boolean = false;

//"Nesta seção, demonstro contratos de objetos em parâmetros de funções. 
// O destaque vai para o uso de propriedades opcionais (?), 
// que permitem flexibilidade em payloads ou argumentos sem que o compilador 
// lance erros de tipagem caso o campo não seja enviado."

function olaMundo(mensagem:string): string {

    return `Olá Mundo ${mensagem};`
} 

function exibirCoordenadas(pt: {x: number, y: number}): string {

    return `${pt.x} ${pt.y}`;
}

exibirCoordenadas({x:4, y:6});

function exibirNome(obj: {nome:string, sobrenome?:string}): string {

    let mensagem = '';

    if (obj.sobrenome === undefined) {
        mensagem = `Seu nome é ${obj.nome}`;
    }
    else 
    {
        mensagem = `Seu nome é ${obj.nome} e o sobrenome é ${obj.sobrenome}`;
    }
   
    return mensagem;
    
}

exibirNome({nome: 'Matheus'});

exibirNome({nome: 'Matheus', sobrenome: 'Leite'});

//"Utilizo aqui Union Types para permitir que uma função aceite múltiplos tipos
//  (número ou string). Para lidar com isso de forma segura, 
// aplico o conceito de Narrowing com o operador typeof,
//  garantindo que os métodos corretos sejam executados de acordo com o tipo recebido." 

function exibirIds(id: number | string) {
    
    let mensagem = ';'

    if (typeof id === 'number') {
        mensagem = 'o seu id numérico é ' + id.toString();

    }
else {
     mensagem = id.toUpperCase();
}

    return mensagem;

}
 exibirIds(3);

 exibirIds('345');

//"Interfaces são essenciais para padronizar contratos de objetos 
// e entidades na arquitetura da aplicação, promovendo reutilização e manutenibilidade.
//  Também utilizo tipos literais para restringir parâmetros 
// a um conjunto fixo de opções válidas, impedindo valores inesperados."

 interface Ponto  {
    x: number,
    y: number 
 }

 function imprimirPonto(p: Ponto) {

    return `O seu ponto é ${p.x}${p.y}`;
 }

 imprimirPonto({x: 3, y: 5});

 function imprimirTexto(texto: string, alinhamento: 'left' | 'right' | 'center') {

 }

 imprimirTexto('meu texto', 'left');

 //"Trabalho aqui com a segurança contra valores nulos.
 //  Demonstro a diferença entre null e undefined e utilizo o operador 
 // de encadeamento opcional (?.), que é uma boa prática moderna para 
 // evitar erros de runtime do tipo 'Cannot read properties of undefined'."
 
 var teste = null;

    console.log(teste); //null

    var teste2;

    console.log(teste2); //undefined

    function vivendoPerigosamente(x?: number | null) {
        console.log(x?.toFixed())
    }

    vivendoPerigosamente(4);

    //"Aqui exibo as duas formas sintáticas suportadas pelo TypeScript para 
    // tipagem de arrays: a notação genérica Array<T> e a notação de colchetes T[],
    //  garantindo tipagem forte nas coleções de dados."

    function fazerAlgo(lista: Array<string>) {

    }

    function fazerAlgoTambem(lista: string[]) {
        
    }

    fazerAlgo(new Array('hello', 'world'));

    fazerAlgoTambem(['hello', 'world']);

    //"Esta seção cobre pilares fundamentais da Orientação a Objetos. 
    // Utilizo construtores para inicialização de classes, modificadores como readonly
    //  para imutabilidade de propriedades e encapsulamento com propriedades private. 
    // Também demonstro o uso de Getters e Setters para interceptar e
    //  validar atribuições e leituras de dados de forma controlada."

    class Point {
        x: number = 0;
        y: number = 0;
    }

    let p = new Point();

    p.x = 4;
    p.y = 4;

    console.log(`${p.x}${p.y}`);

    class BoasVindas {
        mensagem: string;

        constructor() {
            this.mensagem = 'Bem-vindo!';
        }
    }

    let m = new BoasVindas();

    console.log(m.mensagem);

    class Saudacoes {
        readonly mensagem: string;

        constructor() {
            this.mensagem = 'Muito bem-vindo!';

        }

        dizerOla() {
            console.log(this.mensagem)
        }

    }
    
    let s = new Saudacoes();

            class C {
                private _length = 0;

            get length(): number {

                if (this.length > 0)
                    return 100;
                else
                    return this._length;
            }

            set length(value: number) {
                
                if (value > 10)
                    this._length = value;
            }

        }    

        let c = new C();

        c.length = 100;

        console.log(C.length);

        //"Fecho o código demonstrando conceitos avançados de OO e polimorfismo. 
        // Com o implements, garanto que diferentes classes sigam rigidamente
        //  um contrato estrutural definido por uma interface. E com o extends,
        //  aplico herança de classes, permitindo o reaproveitamento de código
        //  e a especialização de comportamentos entre classes pai e filhas."
        
        interface Pingavel {
            ping(): void
            value: number
        }

        class Sonar implements Pingavel {
            
            ping(): void {
                console.log('ping');
            }

            value: number = 3;

        }

        class Ball implements Pingavel {
            ping(): void{

            }

            value: number = 4;
        }

        let sonar = new Sonar();

        sonar.ping();
               

        class Animal {
            andar() {
                console.log('animal andando');
            }
        }

        class Cachorro extends Animal {
            latir() {
                console.log('au au');
            }
        } 

        let viraLata = new Cachorro();

        helloWord();

       let r = new RandomNumbers();

       console.log(pi);

        

    