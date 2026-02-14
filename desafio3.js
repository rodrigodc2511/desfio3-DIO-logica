// Verificando o ataque de heróis


const prompt = require('prompt-sync')(); 



let idadeJogador = 0
let nomeJogador = " "
let tipoHeroi = " "
let continuarJogo = "s"

const mensagemIdade = "Digite a sua idade: ";
const nomeJogadorMensagem = "Digite o seu nome, jogador: ";
const tipoHeroiMensagem = "Escolha o tipo de herói (Mago, Guerreiro, Monge ou Ninja): ";






class TipoHeroi {

    constructor(nome,idade,tipo){
        this.nome = this.capitalizar(nome);
        this.idade = idade;
        this.tipo = tipo;
    }

    arma = "";



    capitalizar(texto) {
        if(!texto) return "";
        texto = texto.trim().toLowerCase();
        if(texto.length === 0) return "";
        return texto[0].toUpperCase() + texto.slice(1);
    }

    
        
    
    apresentarJogador(){
        console.log(`\nVai começar o jogo !O jogador ${this.nome} tem ${this.idade} anos de idade.\n`);
    }

        apresentarHeroi(){
          const tipo = (this.tipo || "").toLowerCase();
          const displayTipo = this.capitalizar(this.tipo);

          if(tipo === "mago"){
              this.arma = "magia";  
              console.log(`\nO ${displayTipo} atacou usando ${this.arma}!\n`);
          }
          else if(tipo === "guerreiro"){
              this.arma = "espada";
              console.log(`\nO ${displayTipo} atacou usando ${this.arma}!\n`);
          }
          else if(tipo === "monge"){
              this.arma = "artes marciais";
              console.log(`\nO ${displayTipo} atacou usando ${this.arma}!\n`);
          }
          else if(tipo === "ninja"){
              this.arma = "shuriken";
              console.log(`\nO ${displayTipo} atacou usando ${this.arma}!\n`);   
          }
          else{
            console.log(`\nCaro ${this.nome}, o tipo de herói é desconhecido, não pode atacar.\n`);
          }
        }

}






console.log("Bem-vindo ao ataque de heróis!");

do {
    idadeJogador = parseInt(prompt(mensagemIdade));
    

    while(idadeJogador<0){

        console.log("A entrada de dados não pode ser negativa. Por favor, digite um valor válido.");
        idadeJogador = parseInt(prompt(mensagemIdade));

    }
    
    
    nomeJogador = prompt(nomeJogadorMensagem);
    tipoHeroi = prompt(tipoHeroiMensagem);
    
    let heroi = new TipoHeroi(nomeJogador, idadeJogador, tipoHeroi);
    heroi.apresentarJogador();
    heroi.apresentarHeroi();     


    continuarJogo = prompt("\nDeseja continuar jogando? (s/n) :").toLowerCase()

    while(continuarJogo !== "s" && continuarJogo !== "n"){
        continuarJogo = prompt("\n\nEntrada inválida. Por favor, digite 's' para sim ou 'n' para não: ").toLowerCase()
    }

    idadeJogador = 0;
    nomeJogador = " ";

}while(continuarJogo === "s")


console.log("\nFim  do jogo !\n\n");    







