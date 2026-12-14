const botonFondo = document.getElementById("backgroundbutton");
const botonHobbies = document.getElementById("hobbiesButton");

const backgroundColor = document.getElementById('body')
const hobbiesList = document.getElementById('hobbiesList')


botonFondo.addEventListener('click', () => {
    console.log('HAS PULSADO EL BOTON');
    backgroundColor.style.backgroundColor = 'yellow'
});

botonHobbies.addEventListener('click', () => {
    hobbiesList.style.visibility = 'visible'
    console.log('HAS PULSADO EL BOTON 2');
})