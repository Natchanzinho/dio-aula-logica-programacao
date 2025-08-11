//Operadores Lógicos
// AND (&&), OR (||) e NOT (!)
// AND (&&)
let idadeMinima = 18
let idadeUsuario = 15
let passaporteEhVerificado = true
let resultado = (idadeUsuario >= idadeMinima) && (passaporteEhVerificado === true)
console.log(resultado)
//retorno false

idadeUsuario = 21
resultado = (idadeUsuario >= idadeMinima) && (passaporteEhVerificado === true)
console.log(resultado)
//retorno true

//100 moedas coletadas e 1 item estrelas
let moedasColetadas = 100
let item = "Estrela"
let resultado2 = (moedasColetadas >= 100) && (item === "Estrela")
console.log(resultado2)
//retorno true

// OR (||) - o personagem só pode sair se tiver sem chuva OU com guarda chuva
let tempo = "sol"
let item2 = "guarda chuva"
let podeSair = (tempo !== "chuva") || (item === "guarda chuva")
console.log("Nosso persogem pode sair? " + podeSair)
//retorno true

tempo = "chuva"
item2 = "guarda chuva"
podeSair = (tempo !== "chuva") || (item2 === "guarda chuva")
console.log("Nosso persogem pode sair? " + podeSair)
//retorno true

tempo = "chuva"
item2 = "pá"
podeSair = (tempo !== "chuva") || (item === "guarda chuva")
console.log("Nosso persogem pode sair? " + podeSair)
//retorno false

// NOT (!) - nega uma afirmação
let clima = "chuva"
let resulta = (clima !== "chuva")
console.log(resulta)
//retorno false

clima = "chuva"
resulta = (clima !== "chuva")
console.log(!resulta)
//retorno true