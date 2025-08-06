function aleatorio(min, max) {
  min *= 1000;
  max *= 1000;
  return Math.floor(Math.random() * (max - min) + min);
}
function espera(msg, tempo) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(msg);
    }, tempo);
  });
}

espera('frase1', aleatorio(1, 3))
.then((resposta) => {
 console.log(resposta);
 return espera('frase2', aleatorio(1, 3));
})
.then((resposta) => {
  console.log(resposta);
})
.catch();