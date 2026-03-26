let puntos = 0;
let respuestaCorrecta;
let tiempo = 30;
let intervalo;
let dificultad = "facil";

function iniciarJuego(nivel) {
  dificultad = nivel;

  document.getElementById("inicio").style.display = "none";
  document.getElementById("game").style.display = "block";

  puntos = 0;
  tiempo = 30;

  intervalo = setInterval(contador, 1000);

  nuevaPregunta();
}

function nuevaPregunta() {
  let a, b;

  if (dificultad === "facil") {
    a = Math.floor(Math.random() * 10);
    b = Math.floor(Math.random() * 10);
    respuestaCorrecta = a + b;
    document.getElementById("pregunta").textContent = `¿Cuánto es ${a} + ${b}?`;
  }

  if (dificultad === "medio") {
    a = Math.floor(Math.random() * 12);
    b = Math.floor(Math.random() * 12);
    respuestaCorrecta = a * b;
    document.getElementById("pregunta").textContent = `¿Cuánto es ${a} × ${b}?`;
  }

  if (dificultad === "dificil") {
    a = Math.floor(Math.random() * 20);
    b = Math.floor(Math.random() * 10) + 1;
    respuestaCorrecta = a - b;
    document.getElementById("pregunta").textContent = `¿Cuánto es ${a} - ${b}?`;
  }

  let opciones = [
    respuestaCorrecta,
    respuestaCorrecta + 1,
    respuestaCorrecta - 1,
    respuestaCorrecta + 2
  ];

  opciones.sort(() => Math.random() - 0.5);

  let contenedor = document.getElementById("opciones");
  contenedor.innerHTML = "";

  opciones.forEach(op => {
    let boton = document.createElement("button");
    boton.textContent = op;
    boton.onclick = () => verificar(op);
    contenedor.appendChild(boton);
  });
}

function verificar(respuesta) {
  if (respuesta === respuestaCorrecta) {
    puntos++;
    document.getElementById("resultado").textContent = "✅ Correcto!";
  } else {
    document.getElementById("resultado").textContent = "❌ Incorrecto";
  }

  document.getElementById("puntos").textContent = puntos;
  nuevaPregunta();
}

function contador() {
  tiempo--;
  document.getElementById("tiempo").textContent = tiempo;

  if (tiempo <= 0) {
    clearInterval(intervalo);
    alert("⏰ Tiempo terminado. Puntos: " + puntos);
    location.reload();
  }
}