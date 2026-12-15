// para que el boton no haga submit
const form = document.getElementById('miFormulario');

form.addEventListener('submit', (event) => {
  event.preventDefault();
});

//validar formulario
function validateForm() {
  let email = document.forms["miFormulario"]["email"].value;
  let lastName = document.forms["miFormulario"]["lastName"].value;
  let message = document.forms["miFormulario"]["message"].value;
  let name = document.forms["miFormulario"]["fname"].value;

  if (name == "") {
    alert("Name must be filled out");
    
  }
  if (email == "") {
    alert("Email must be filled out");
   
  }
  if (lastName == "") {
    alert("Last Name must be filled out");
    
  }
  if (message == "") {
    alert("message must be filled out");
    return false;
  }
  else {
    alert("DONE")
    document.getElementById("miFormulario").reset(); // RESET FOMULARIO
  }
}






