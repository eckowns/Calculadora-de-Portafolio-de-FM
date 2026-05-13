document.getElementById('btnCalcular').onclick = function() {
    const nombre = document.getElementById('cliente').value;
    const capital = parseFloat(document.getElementById('capital').value);
    const errorDiv = document.getElementById('errorContainer');
    const resArea = document.getElementById('resultadoArea');
    
    errorDiv.innerText = "";
    let errores = [];

    if (!nombre) errores.push("Falta el nombre del cliente.");
    if (isNaN(capital) || capital <= 0) errores.push("El capital debe ser mayor a 0.");

    const nombres = document.getElementsByClassName('inst-nombre');
    const porcentajes = document.getElementsByClassName('inst-porcentaje');
    const rentabilidades = document.getElementsByClassName('inst-rentabilidad');
    
    let sumaPorc = 0;
    let rentPonderada = 0;
    let detalleHTML = "<ul>";

    for (let i = 0; i < 4; i++) {
        let p = parseFloat(porcentajes[i].value) || 0;
        let r = parseFloat(rentabilidades[i].value) || 0;
        let n = nombres[i].value || "Inst. " + (i + 1);

        if (p < 0 || p > 100) errores.push(`Instrumento ${i+1}: % debe ser entre 0 y 100.`);
        if (r < -20 || r > 50) errores.push(`Instrumento ${i+1}: Rentabilidad debe ser entre -20 y 50.`);

        sumaPorc += p;
        let monto = capital * (p / 100);
        rentPonderada += (p * r / 100);
        detalleHTML += `<li>${n}: $${Math.round(monto).toLocaleString('es-CL')}</li>`;
    }
    detalleHTML += "</ul>";

    if (Math.abs(sumaPorc - 100) > 0.1) {
        errores.push(`La suma de los porcentajes debe ser 100% (Actual: ${sumaPorc}%).`);
    }

    if (errores.length > 0) {
        errorDiv.innerText = errores.join("\n");
        resArea.style.display = "none";
        return;
    }

    const valorFinal = capital * (1 + rentPonderada / 100);

    document.getElementById('detalleMontos').innerHTML = detalleHTML;
    document.getElementById('resRentPonderada').innerText = rentPonderada.toFixed(2);
    document.getElementById('resValorFinal').innerText = "$" + Math.round(valorFinal).toLocaleString('es-CL');

    let cat = "";
    let clase = "";
    if (rentPonderada >= 10) { cat = "Portafolio Agresivo"; clase = "cat-agresivo"; }
    else if (rentPonderada >= 5) { cat = "Portafolio Equilibrado"; clase = "cat-equilibrado"; }
    else if (rentPonderada >= 0) { cat = "Portafolio Conservador"; clase = "cat-conservador"; }
    else { cat = "Portafolio en Riesgo"; clase = "cat-riesgo"; }

    document.getElementById('categoriaBadge').innerText = cat;
    resArea.className = clase;
    resArea.style.display = "block";
};
