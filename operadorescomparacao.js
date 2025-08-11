//Operadores de Comparação(Relacionais)
//(==)(===)(!=)(<)(>)(>=)(<=)

let marca = "Apple"

//== é para comparar se os valores são iguais
console.log(marca == "Apple")
//retorno true

console.log(marca == "Samsung")
//retorno false


//=== é para comparar os valores e o formato (apenas JavaScript)
let numero = 5

console.log(numero === 5)
//retorno true

console.log (numero === "5")
//retorno false ("5" é texto por estar entre aspas) formato diferente

//!= ou !== é para comparar se valores são diferentes
console.log(marca != "Apple")
//retorno false

console.log(marca != "Samsung")
//retorno true


//guardar valor em uma variável de resultado TRUE?FALSE
let marka = "Apple"
let resultado = marca === "Samsung"

console.log(resultado)
//retorno false


//guardar valor em uma variável de resultado TRUE?FALSE
let cpfBloqueado = "123.456.789-00"
let cpfUsuario = "987.654.321-00"
let bloqueado = cpfBloqueado === cpfUsuario

console.log("O usuário está barrado? " + bloqueado)
//retorno - O usuário está barrado? false


//comparando com '!=' (diferente)
let CPFPermitido = "222.555.333-01"
let CPFDoUsuario = "222.555.333-02"

let ehBloqueado = CPFPermitido !== CPFDoUsuario
console.log("É um usuário inválido? " + ehBloqueado)
//retorno - É um usuário inválido? true


let idadeMinima = 18
let idadeUsuario = 15
let idadePermitidaValida = idadeMinima < idadeUsuario
console.log (idadePermitidaValida)
//retorno false

idadeUsuario = 25
idadePermitidaValida = idadeMinima < idadeUsuario
console.log (idadePermitidaValida)
//retorno true

idadeUsuario = 18
idadePermitidaValida = idadeMinima < idadeUsuario
console.log (idadePermitidaValida)
//retorno false

idadePermitidaValida = idadeMinima <= idadeUsuario
console.log (idadePermitidaValida)
//retorno true

let idadeDeCorte = 50
let idadeUser = 18
let resultadoEhTerceiraIdade = idadeUser > idadeDeCorte
console.log(resultadoEhTerceiraIdade)
//retorno false

idadeUser = 60
resultadoEhTerceiraIdade = idadeUser > idadeDeCorte
console.log(resultadoEhTerceiraIdade)
//retorno true

idadeUser = 50
resultadoEhTerceiraIdade = idadeUser > idadeDeCorte
console.log(resultadoEhTerceiraIdade)
//retorno false

idadeUser = 50
resultadoEhTerceiraIdade = idadeUser >= idadeDeCorte
console.log(resultadoEhTerceiraIdade)
//retorno true