(function () {
  let palabras = ["java", "script", "quinto", "kinal", "bimestre", 
    "variable", "breyner", "benitez", "alvaro", "calderon", "juego", 
    "informatica", "funcion", "ciclos", "html", "ahorcado", "github", 
    "commit", "rama", "codigo"];

  let palabra = palabras[Math.floor(Math.random() * palabras.length)];
  let oculta = [];
  for (let i = 0; i < palabra.length; i++) {
    oculta[i] = "_";
  }

  let intentos = 0;
  let max = 7;

  let dibujos = [
    "",
    " O ",
    " O \n | ",
    " O \n | \n/",
    " O \n | \n/ \\",
    " O \n/| \n/ \\",
    " O \n/|\\ \n/ \\",
    "PERDISTE"
  ];

  function mostrarPalabra() {
    let texto = oculta.join("").toUpperCase();
    document.getElementById("palabra").textContent = texto.split("").join(" ");
  }

  function dibujo() {
    document.getElementById("dibujo").textContent = dibujos[intentos];
  }

  function teclas() {
    let cont = document.getElementById("letras");
    let letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
    for (let i = 0; i < letras.length; i++) {
      let b = document.createElement("button");
      b.textContent = letras[i];
      b.onclick = function () { probarLetra(letras[i].toLowerCase(), b); };
      cont.appendChild(b);
    }
  }

  function probarLetra(letra, boton) {
    boton.disabled = true;
    let acierto = false;

    for (let i = 0; i < palabra.length; i++) {
      if (palabra[i] === letra) {
        oculta[i] = letra;
        acierto = true;
      }
    }

    if (!acierto) {
      intentos++;
      dibujo();
    }

    mostrarPalabra();

    if (oculta.join("") === palabra) {
      document.getElementById("mensaje").textContent = "Bieeen, La palabra era: " + palabra;
      desactivar();
    } else if (intentos >= max) {
      document.getElementById("mensaje").textContent = "Que maaal, la palabra era: " + palabra;
      desactivar();
    }
  }

  function desactivar() {
    let botones = document.querySelectorAll("#letras button");
    botones.forEach(b => b.disabled = true);
  }

  mostrarPalabra();
  dibujo();
  teclas();
})();
