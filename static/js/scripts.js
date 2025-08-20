let currentChart = null;

// Cargar créditos (tabla + gráfica)
function cargarCreditos() {
  fetch("/creditos")
    .then((res) => res.json())
    .then((data) => {
      const tbody = document.querySelector("#tablaCreditos tbody");
      tbody.innerHTML = "";
      let total = 0;

      data.forEach((c) => {
        total += parseFloat(c.monto);

        const row = `
          <tr>
            <td>${c.id}</td>
            <td>${c.cliente}</td>
            <td>${c.monto}</td>
            <td>${c.tasa_interes}</td>
            <td>${c.plazo}</td>
            <td>${c.fecha_otorgamiento}</td>
            <td>
              <button class="btn btn-sm btn-warning" onclick="abrirModal(${c.id})">Editar</button>
              <button class="btn btn-sm btn-danger" onclick="eliminarCredito(${c.id})">Eliminar</button>
            </td>
          </tr>`;
        tbody.innerHTML += row;
      });

      // Actualizar gráfica
      const ctx = document.getElementById("graficoTotal").getContext("2d");
      if (currentChart) currentChart.destroy();
      currentChart = new Chart(ctx, {
        type: "bar",
        data: {
          labels: ["Total"],
          datasets: [{ label: "Total de créditos", data: [total] }],
        },
      });
    });
}

// Registrar nuevo crédito
document.getElementById("creditoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fecha = document.getElementById("fecha").value;

  // valida que sea YYYY-MM-DD
  const regexFecha = /^\d{4}-\d{2}-\d{2}$/;
  if (!regexFecha.test(fecha)) {
    alert("El formato de la fecha debe ser YYYY-MM-DD");
    return;
  }

  const nuevo = {
    cliente: document.getElementById("cliente").value,
    monto: parseFloat(document.getElementById("monto").value),
    tasa_interes: parseFloat(document.getElementById("tasa").value),
    plazo: parseInt(document.getElementById("plazo").value),
    fecha_otorgamiento: fecha
  };


  fetch("/creditos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevo),
  }).then(() => {
    document.getElementById("creditoForm").reset();
    cargarCreditos();
  });
});

// Abrir modal y llenar campos
function abrirModal(id) {
  fetch(`/creditos`)
    .then(res => res.json())
    .then(data => {
      const c = data.find(x => x.id === id);
      document.getElementById("editarId").value = c.id;
      document.getElementById("editarCliente").value = c.cliente;
      document.getElementById("editarMonto").value = c.monto;
      document.getElementById("editarTasa").value = c.tasa_interes;
      document.getElementById("editarPlazo").value = c.plazo;
      document.getElementById("editarFecha").value = c.fecha_otorgamiento;

      const modal = new bootstrap.Modal(document.getElementById("modalEditar"));
      modal.show();
    });
}

// Enviar actualización
document.getElementById("editarForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("editarId").value;
  const fechaEdit = document.getElementById("editarFecha").value;

  // validar YYYY-MM-DD
  const regexFecha = /^\d{4}-\d{2}-\d{2}$/;
  if (!regexFecha.test(fechaEdit)) {
    alert("El formato de la fecha debe ser YYYY-MM-DD");
    return;
  }

  const actualizado = {
    cliente: document.getElementById("editarCliente").value,
    monto: parseFloat(document.getElementById("editarMonto").value),
    tasa_interes: parseFloat(document.getElementById("editarTasa").value),
    plazo: parseInt(document.getElementById("editarPlazo").value),
    fecha_otorgamiento: fechaEdit
  };

  fetch(`/creditos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(actualizado),
  }).then(() => {
    bootstrap.Modal.getInstance(document.getElementById("modalEditar")).hide();
    cargarCreditos();
  });
});


// Eliminar crédito
function eliminarCredito(id) {
  fetch(`/creditos/${id}`, { method: "DELETE" })
    .then(() => cargarCreditos());
}

window.onload = cargarCreditos;
