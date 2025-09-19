class Hero {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;

        switch (this.tipo) {
            case "mago":
                ataque = "usou magia";
                break;
            case "guerreiro":
                ataque = "usou espada";
                break;
            case "monge":
                ataque = "usou artes marciais";
                break;
            case "ninja":
                ataque = "usou shuriken";
                break;
            default:
                ataque = "fez um ataque desconhecido";
        }

        console.log(`O ${this.tipo} ${this.nome} atacou e ${ataque}!`);
    }
}

// Testando
let supremo = new Hero("Supremo", 28, "guerreiro");
let sabio = new Hero("Sábio", 73, "mago");
let oculto = new Hero("Oculto", 45, "ninja");
let zen = new Hero("Zen", 60, "monge");

supremo.atacar();
sabio.atacar();
oculto.atacar();
zen.atacar();
