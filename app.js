const state = {
    nombre: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    fechaNacimiento: "",
    genero: "",
    entidad: "",
    matricula: ""
  };
  
  const elements = {
    nombre: document.getElementById("nombre"),
    apellidoPaterno: document.getElementById("apellidoPaterno"),
    apellidoMaterno: document.getElementById("apellidoMaterno"),
    fechaNacimiento: document.getElementById("fechaNacimiento"),
    genero: document.getElementById("genero"),
    entidad: document.getElementById("entidad"),
    matricula: document.getElementById("matricula"),
    resultado: document.getElementById("resultado"),
    matriculaError: document.getElementById("matriculaError")
  };
  
  const soloLetras = (texto) => texto.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
  const soloNumeros = (texto) => texto.replace(/\D/g, "");
  
  const normalizarTexto = (texto) =>
    texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ñ/gi, "n")
      .toUpperCase()
      .trim();
  
  const obtenerPrimeraVocalInterna = (apellido) => {
    const texto = normalizarTexto(apellido);
    const vocales = ["A", "E", "I", "O", "U"];
  
    const interna = texto
      .slice(1)
      .split("")
      .find((letra) => vocales.includes(letra));
  
    const cualquierVocal = texto
      .split("")
      .find((letra) => vocales.includes(letra));
  
    return interna || cualquierVocal || "X";
  };
  
  const obtenerPrimeraLetra = (texto) => {
    const limpio = normalizarTexto(texto);
    return limpio.charAt(0) || "X";
  };
  
  const formatearFecha = (fecha) => {
    if (!fecha) return "";
  
    const [anio, mes, dia] = fecha.split("-");
    return `${anio.slice(-2)}${mes}${dia}`;
  };
  
  const matriculaEsValida = (matricula) => /^\d{9}$/.test(matricula);
  
  const calcularSumaMatricula = (matricula) =>
    matricula
      .slice(-4)
      .split("")
      .map(Number)
      .reduce((acumulador, numero) => acumulador + numero, 0);
  
  const generarCUE = ({
    nombre,
    apellidoPaterno,
    apellidoMaterno,
    fechaNacimiento,
    genero,
    entidad,
    matricula
  }) => {
    if (!matriculaEsValida(matricula)) {
      return "Matrícula Inválida";
    }
  
    if (
      !nombre.trim() ||
      !apellidoPaterno.trim() ||
      !apellidoMaterno.trim() ||
      !fechaNacimiento ||
      !genero ||
      !entidad
    ) {
      return "Completa los datos para generar el CUE";
    }
  
    const letras = [
      obtenerPrimeraLetra(apellidoPaterno),
      obtenerPrimeraVocalInterna(apellidoPaterno),
      obtenerPrimeraLetra(apellidoMaterno),
      obtenerPrimeraLetra(nombre)
    ].join("");
  
    const fecha = formatearFecha(fechaNacimiento);
    const suma = calcularSumaMatricula(matricula);
  
    return `${letras}${fecha}${genero}${entidad}-${suma}`;
  };
  
  const validarMatriculaVisual = (matricula) => {
    let mensaje = "";
  
    if (matricula.length > 0 && !/^\d+$/.test(matricula)) {
      mensaje = "La matrícula solo debe contener números.";
    } else if (matricula.length > 0 && matricula.length !== 9) {
      mensaje = "La matrícula debe tener exactamente 9 dígitos.";
    }
  
    elements.matriculaError.textContent = mensaje;
    elements.matricula.classList.toggle("input-error", mensaje !== "");
  };
  
  const render = () => {
    validarMatriculaVisual(state.matricula);
    elements.resultado.textContent = generarCUE(state);
  };
  
  const actualizarEstado = (campo, valor) => {
    state[campo] = valor;
    render();
  };
  
  elements.nombre.addEventListener("input", (e) => {
    const valor = soloLetras(e.target.value);
    e.target.value = valor;
    actualizarEstado("nombre", valor);
  });
  
  elements.apellidoPaterno.addEventListener("input", (e) => {
    const valor = soloLetras(e.target.value);
    e.target.value = valor;
    actualizarEstado("apellidoPaterno", valor);
  });
  
  elements.apellidoMaterno.addEventListener("input", (e) => {
    const valor = soloLetras(e.target.value);
    e.target.value = valor;
    actualizarEstado("apellidoMaterno", valor);
  });
  
  elements.fechaNacimiento.addEventListener("input", (e) => {
    actualizarEstado("fechaNacimiento", e.target.value);
  });
  
  elements.genero.addEventListener("change", (e) => {
    actualizarEstado("genero", e.target.value);
  });
  
  elements.entidad.addEventListener("change", (e) => {
    actualizarEstado("entidad", e.target.value);
  });
  
  elements.matricula.addEventListener("input", (e) => {
    const valor = soloNumeros(e.target.value).slice(0, 9);
    e.target.value = valor;
    actualizarEstado("matricula", valor);
  });
  
  render();