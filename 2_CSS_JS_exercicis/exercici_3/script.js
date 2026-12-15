//añadir una sección dinámica(creada desde JS) append() y createElement()
const newSection = document.createElement("p");
newSection.innerHTML = "Date : " + Date();
document.body.appendChild(newSection)

//Eliminar una sección remove()
const removeSection = document.getElementById("sectionToRemove");
removeSection.remove()

//Cambiar texto de un título con textContent
const titleToChange = document.getElementById("titleToChange")
titleToChange.textContent = "Lugares recomendables";

//Ocultar y mostrar una imagen
const newButtonHidden = document.createElement("button");
const newButtonVisible = document.createElement("button")
const illasCies = document.getElementById("cies");

newButtonHidden.innerHTML = "Ocultar imagen";
newButtonVisible.innerHTML = "Mostrar imagen"
document.getElementById("cies").appendChild(newButtonHidden)
document.getElementById("cies").appendChild(newButtonVisible)

newButtonHidden.addEventListener('click', () => {
    document.getElementById("fotoCies").style.visibility = 'hidden'
});

newButtonVisible.addEventListener('click', () => {
    document.getElementById("fotoCies").style.visibility = 'visible'
});
