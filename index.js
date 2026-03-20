class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar(){
        let ataque;

        if(this.tipo === "mago"){
            ataque = "magia";
        } else if (this.tipo === "guerreiro") {
            ataque = "espada";
        } else if (this.tipo === "monge") {
            ataque = "artes marciais";
        } else if (this.tipo === "ninja") {
            ataque = "shuriken";
        } else {
            ataque = "um ataque desconhecido";
        }
        console.log(" ")
        console.log(`o ${this.tipo}  ${this.nome} atacou usando ${ataque}`);
        
    }
}

const heroi1 = new Heroi("Julios" , 28, "mago")
heroi1.atacar();

const heroi2 = new Heroi("Leonidas" , 30 , "guerreiro")
heroi2.atacar();

const heroi3 = new Heroi("Naruto" , 14 , "ninja")
heroi3.atacar();

const heroi4 = new Heroi("Gyomei Himejima" , 26 , "monge")
heroi4.atacar();

const heroi5 = new Heroi("Saitama", 25 , "heroi")
heroi5.atacar();