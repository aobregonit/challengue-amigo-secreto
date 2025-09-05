let listaAmigos = [];
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim(); 
    if (nombre === "") {
        alert(" Debes ingresar un nombre válido");
        return;
    }

    listaAmigos.push(nombre);
    mostrarLista();
    input.value = "";
}

function mostrarLista() {
    let ul = document.getElementById("listaAmigos");
    ul.innerHTML = ""; 
    listaAmigos.forEach((amigo) => {
        let li = document.createElement("li");
        li.textContent = amigo;
        ul.appendChild(li);
    });
}
function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert(" Primero debes agregar al menos un amigo");
        return;
    }
    let indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    let amigoSecreto = listaAmigos[indiceAleatorio];
    let ulResultado = document.getElementById("resultado");
    ulResultado.innerHTML = `<li> El amigo secreto sorteado es: <strong>${amigoSecreto}</strong></li>`;
}
