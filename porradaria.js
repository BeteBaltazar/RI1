class Personagem{
    constructor(nometrue,codinome,armaPrincipal,armaSecundaria,velocidade,forca,resistencia){
        this.armaPrincipal = armaPrincipal
        this.armaSecundaria = armaSecundaria
        this.codinome = codinome
        this.forca = forca
        this.nometrue = nometrue
        this.resistencia = resistencia
        this.velocidade = velocidade
    }

    descricao(){
    return "Nome do personagem: " + this.nometrue + "\n"
        + "Codinome do personagem: " + this.codinome + "\n"
        + "Arma principal: " + this.armaPrincipal + "\n"
        + "Arma secundaria: " + this.armaSecundaria + "\n"
        + "Nível de velocidade: " + this.velocidade + "\n"
        + "Nível de força: " + this.forca + "\n"
        + "Nível de resistência: " + this.resistencia + "\n"
    }
}

const capitaoAmerica = new Personagem('Steve Rogers','Capitão America','Escudo','Pistola Colt M1911',48,52,58)
const falcao = new Personagem('Sam Wilson','Falcão','Asas mecânicas', 'Submetralhadoras',72,35,42)
const gaviaoarqueiro = new Personagem('Clint Barton', 'Gavião Arqueiro', 'Arco e Flecha','Katana',34,24,30)
const homemdeferro = new Personagem('Anthony Edward Stark','Homem de ferro','Armadura Tecnologica com armas ficcionais','Seu próprio cérebro',76,74,80)
const homemaranha = new Personagem('Peter Benjamin Parker','Homem-Aranha','Lançadores de teia','',82,78,72)
const hulk = new Personagem('Bruce Banner','Hulk','Ele mesmo','',62,98,99)
const maquinadecombate = new Personagem('James Rhodes','Máquina de combate','Armadura Tecnologica com armas balísticas','',68,79,85)
const panteranegra = new Personagem('TChalla','Pantera Negra','Garras retráteis de vibranium','Adagas de energia',58,55,62)
const thor = new Personagem('Thor Odinson','Thor','Martelo Mjolnir','Deus',88,96,98)
const viuvanegra = new Personagem('Natasha Romanoff','Viúva Negra','Mordida da Viúva','Ser bonita',32,22,28)
const thanos = new Personagem('Thanos','Thanos','Manopla do Infinito','Espada de duas lâminas',84,97,97)

const arrayPersonagens = [capitaoAmerica,falcao,gaviaoarqueiro,homemdeferro,homemaranha,hulk,maquinadecombate,panteranegra,thor,viuvanegra,thanos]

// console.log(arrayPersonagens[10].nometrue) //teste
// console.log(thanos.descricao()) //teste

let quantidadebatalhas = 1
for(let i = 0; i < arrayPersonagens.length; i++){
    for(let j = i+1; j < arrayPersonagens.length; j++){
        p1 = arrayPersonagens[i]
        p2 = arrayPersonagens[j]

        console.log(`B A T A L H A  E P I C A  N Ú M E R O ${quantidadebatalhas}`)

        console.log(`Comparando ${p1.codinome} com ${p2.codinome}`.toUpperCase())
        console.log(`[ ${p1.codinome.toUpperCase()} ]`)
        console.log(p1.descricao())
        console.log(`[ ${p2.codinome.toUpperCase()} ]`)
        console.log(p2.descricao())
        console.log('RESULTADO')

        const skills = ["velocidade","forca","resistencia"]
        for(let s = 0; s < skills.length; s++){
	        if (p1[skills[s]] > p2[skills[s]]){
		        console.log(`${p1.codinome} vence ${p2.codinome} em ${skills[s]}`)
	        }
	        else{
		        console.log(`${p2.codinome} vence ${p1.codinome} em ${skills[s]}`)
	        }
        }
        console.log('-----------')
        console.log(' ')
        quantidadebatalhas++
}
}
