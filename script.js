let total = 0;

function agregar(nombre, precio){

    const lista = document.getElementById("lista");

    const item = document.createElement("li");

    item.innerHTML = `
        ${nombre} - Bs ${precio}
        <button onclick="eliminar(this, ${precio})">X</button>
    `;

    lista.appendChild(item);

    total += precio;

    document.getElementById("total").innerText = total;
}

function eliminar(boton, precio){

    boton.parentElement.remove();

    total -= precio;

    document.getElementById("total").innerText = total;
}