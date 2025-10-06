const display = document.querySelector('.display');
const botons = document.querySelectorAll('.btn');

botons.forEach(boton => {
    boton.addEventListener('click', () => {
        const botonclick = boton.textContent;

        if (boton.id === 'C') {
            display.textContent = '0';
            return;
        }

        if (boton.id === 'CE') {
            if (display.textContent.length === 1 || display.textContent === 'ERROR') {
                display.textContent = '0';
            } else {
                display.textContent = display.textContent.slice(0, -1);
            }
            return;
        }

        if (boton.id === 'igual') {
            try {
                display.textContent = eval(display.textContent);
            } catch {
                display.textContent = 'ERROR'
            }
            return;
        }

        if (display.textContent === '0' || display.textContent === 'ERROR') {
            display.textContent = botonclick;
        } else {
            display.textContent += botonclick;
        }
    })
})