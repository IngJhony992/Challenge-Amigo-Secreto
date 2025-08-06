// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

/*
En este desafío, desarrollarás una aplicación que permita a los usuarios ingresar nombres de amigos en una lista 
para luego realizar un sorteo aleatorio y determinar quién es el "amigo secreto".

El usuario deberá agregar nombres mediante un campo de texto y un botón "Adicionar". 
Los nombres ingresados se mostrarán en una lista visible en la página, y al finalizar, 
un botón "Sortear Amigo" seleccionará uno de los nombres de forma aleatoria, mostrando el resultado en pantalla.

Fucionalidades:

Agregar nombres: Los usuarios escribirán el nombre de un amigo en un campo de texto y lo agregarán a una lista visible al hacer clic en "Adicionar".

Validar entrada: Si el campo de texto está vacío, el programa mostrará una alerta pidiendo un nombre válido.

Visualizar la lista: Los nombres ingresados aparecerán en una lista debajo del campo de entrada.

Sorteo aleatorio: Al hacer clic en el botón "Sortear Amigo", se seleccionará aleatoriamente un nombre de la lista y se mostrará en la página.
*/

let listaNombres = [];

function agregarAmigo(){
    let nombreDeUsuario = document.getElementById('amigo').value;

    if (nombreDeUsuario != ""){
        listaNombres.push(nombreDeUsuario)
        let listaHTML = document.getElementById("listaAmigos");
        listaHTML.innerHTML = "";

        //Crear los nombres en la lista de HTML
        for (let i = 0; i < listaNombres.length; i++){
            let li = document.createElement("li")
            li.textContent = listaNombres[i];
            listaHTML.appendChild(li);
        }

        document.getElementById('amigo').value = ""; 
       
    } else{
        alert("Por favor, ingrese un nombre válido")
    }
    }

function sortearAmigo(){
    if (listaNombres.length === 0){
        alert("Aún no hay nombres creados. Ingrese uno")
    }else{
        indiceAmigoSecreto = Math.floor(Math.random()*listaNombres.length);
        amigoSecreto = listaNombres[indiceAmigoSecreto]

        let listaHTML = document.getElementById("listaAmigos");
        listaHTML.innerHTML = "";

        let listaHTML2 = document.getElementById("resultado");
        listaHTML2.innerHTML = `El amigo sorteado es: ${amigoSecreto}`;
        listaNombres = [];
    }
}


