const lista= document.getElementById('select')
const boton= document.getElementById('buton')
const input= document.getElementById('dato')
boton.addEventListener('click', (e) => {
    
    const valoragregado= input.value;

    if (valoragregado== "") {
        alert("El campo esta vacio")
    }
    else {
        console.log(valoragregado)

    const elmento = document.createElement('option');
    elmento.classList.add('elemento')

    elmento.textContent= valoragregado

    lista.append(elmento)
}})


