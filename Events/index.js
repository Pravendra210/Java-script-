let fpara = document.getElementById('fpara');
fpara.textContent = "EVENT LISTENER";

function changeText() {
    fpara.textContent = "EVENT LISTENER";
}

fpara.addEventListener('click', changeText);