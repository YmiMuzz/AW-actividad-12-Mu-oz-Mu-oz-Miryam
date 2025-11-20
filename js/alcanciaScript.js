//Array 
let movimientos = [];
let saldoTotal = 0;

function meterDinero(cantidad) {
    const movimiento = {
        tipo: 'ahorro',
        cantidad: cantidad,
        fecha: new Date().toLocaleString()
    };
    
    //array movimientos
    movimientos.push(movimiento);
    
    saldoTotal += cantidad;
    
    actualizarPantalla();
    
    alert(`Metiste $${cantidad} a tu alcancía`);
}

function sacarDinero() {
    const input = document.getElementById('cantidadRetirar');
    const cantidad = parseInt(input.value);
    
    if (isNaN(cantidad) || cantidad <= 0) { //isNaN = is non a number. NO es necesario si ya se definio type="number". Por si acaso
        alert('Por favor ingresa una cantidad válida');
        return;
    }
    
    if (cantidad > saldoTotal) {
        alert('No tienes suficiente dinero en la alcancía 🫵😂');
        return;
    }
   
    const movimiento = {
        tipo: 'retiro',
        cantidad: cantidad,
        fecha: new Date().toLocaleString()
    };
    
    movimientos.push(movimiento);
    
    saldoTotal -= cantidad;
    
    actualizarPantalla();
    
    input.value = '';
    
    alert(`Sacaste $${cantidad} de tu alcancía`);
}

// Función para actualizar toda la pantalla
function actualizarPantalla() {
    
    document.getElementById('saldo').textContent = `$${saldoTotal}`;

    const historialDiv = document.getElementById('historial');
    historialDiv.innerHTML = '';
    
    // Reverse para mostrar movimientos en orden inverso (el más reciente primero [sitio: W3])
    movimientos.slice().reverse().forEach(mov => {
        const div = document.createElement('div');
        div.className = `movimiento ${mov.tipo}`;
        div.innerHTML = `
            <strong>${mov.tipo === 'ahorro' ? 'Ahorro' : 'Retiro'}:</strong> 
            $${mov.cantidad} 
            <small>(${mov.fecha})</small>
        `;
        historialDiv.appendChild(div);
    });
}


// Para guardar todo
function guardarEnLocalStorage() {
    const datos = {
        movimientos: movimientos,
        saldoTotal: saldoTotal
    };
    
    const datosJSON = JSON.stringify(datos);
    localStorage.setItem('alcanciaDigital', datosJSON);
    
    alert('Datos guardados correctamente en LocalStorage :)');
}

function cargarDesdeLocalStorage() {
    const datosGuardados = localStorage.getItem('alcanciaDigital');
    
    if (datosGuardados) {
        // Para cambiar JSON a objeto
        const datos = JSON.parse(datosGuardados);
        
        movimientos = datos.movimientos || [];
        saldoTotal = datos.saldoTotal || 0;
        
        // Actualiza la pantalla
        actualizarPantalla();
        
        alert('Datos cargados desde LocalStorage');
    } else {
        alert('No hay datos guardados previos');
    }
}

function limpiarTodo() {
    if (confirm('¿Estás seguro de que quieres limpiar toda la alcancía? x0x')) {
        movimientos = [];
        saldoTotal = 0;
        actualizarPantalla();
        localStorage.removeItem('alcanciaDigital');
        alert('Alcancía vaciada completamente');
    }
}

// !! CARGA datos al iniciar la página
window.onload = function() {
    cargarDesdeLocalStorage();
};

// Pags de apoyo
// https://www.w3schools.com/python/ref_list_reverse.asp
// https://www.w3schools.com/jsref/jsref_isnan.asp
// https://www.w3schools.com/jsref/met_node_appendchild.asp APPENDCHILD