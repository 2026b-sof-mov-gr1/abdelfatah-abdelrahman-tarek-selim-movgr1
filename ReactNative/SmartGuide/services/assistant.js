// Local replies only. Replace this function with an API call when one exists.

function norm(value) {
  return value
    .toLowerCase()
    .replaceAll('á', 'a')
    .replaceAll('é', 'e')
    .replaceAll('í', 'i')
    .replaceAll('ó', 'o')
    .replaceAll('ú', 'u')
    .replaceAll('ñ', 'n');
}

export function greeting(product, brand, model) {
  return `¡Hola! Soy SmartGuide AI. Estoy aquí para ayudarte con tu ${product.noun} ${brand.name} ${model.code}. ¿Qué problema presenta?`;
}

const cases = [
  {
    test: (q) => /enfria|frio|congel|hielo/.test(q),
    text: (name) =>
      `Para tu ${name}, si no enfría bien:\n1. Confirma que está enchufada y el termostato no está en 0.\n2. Limpia el polvo de la rejilla trasera y deja espacio para ventilar.\n3. Revisa que la puerta selle y no haya quedado entreabierta.\n4. Si la moviste hace poco, espera unas 2 horas antes de usarla.\nSi sigue igual, un técnico debe revisar el compresor o el gas.`,
  },
  {
    test: (q) => /no enciend|no prend|sin energia|no hay luz|muerto/.test(q),
    text: (name) =>
      `Para tu ${name}, si no enciende:\n1. Prueba el tomacorriente con otro aparato.\n2. Revisa que el cable y el breaker no estén dañados o bajados.\n3. Si tiene filtro o tapa de seguridad, confirma que esté bien puesto.\n4. Desconéctalo 5 minutos y vuelve a conectar.\nSi no hay señal de vida, no lo abras: hace falta revisión técnica.`,
  },
  {
    test: (q) => /ruido|suena|golpet|zumb/.test(q),
    text: (name) =>
      `Para tu ${name}, si hace ruido:\n1. Vacía y nivela el equipo; una pata suelta vibra.\n2. Revisa que nada suelto (bandeja, botella, filtro) esté golpeando.\n3. Separa el equipo de la pared.\n4. Anota si el ruido es al arrancar, al girar o todo el tiempo.\nUn zumbido nuevo y fuerte conviene mostrarlo a un técnico.`,
  },
  {
    test: (q) => /agua|fuga|gote|charco/.test(q),
    text: (name) =>
      `Para tu ${name}, si hay agua donde no debería:\n1. Corta el suministro o desconecta si el charco llega a un enchufe.\n2. Revisa mangueras, empaques y la bandeja de drenaje.\n3. Limpia el filtro o el desagüe si el modelo lo tiene.\n4. Seca y observa si vuelve a salir en la siguiente hora.\nSi el agua sale del motor o por dentro del panel, detén el uso.`,
  },
  {
    test: (q) => /no calient|no horne|no cocina|tibio/.test(q),
    text: (name) =>
      `Para tu ${name}, si no calienta:\n1. Confirma la fuente: gas abierto o corriente en el tomacorriente.\n2. Revisa que hayas elegido temperatura y tiempo, no solo la luz interior.\n3. En gas, limpia el quemador y prueba otro.\n4. En eléctrico, mira si la resistencia se pone roja.\nSi huele a gas, cierra la llave y ventila. No busques chispas.`,
  },
  {
    test: (q) => /pantalla|imagen|no se ve|rayas|hdmi/.test(q),
    text: (name) =>
      `Para tu ${name}, si la imagen falla:\n1. Confirma corriente y que el volumen o la fuente no estén en silencio o en otra entrada.\n2. Prueba otro cable HDMI o el menú de entrada.\n3. Reinicia: desconecta 5 minutos.\n4. Si hay imagen pero no sonido, revisa la salida de audio.\nAnota el código en pantalla si aparece.`,
  },
  {
    test: (q) => /wifi|internet|red|conexion|bluetooth/.test(q),
    text: (name) =>
      `Para tu ${name}, si no se conecta:\n1. Olvida la red y vuelve a unirla, con la clave a mano.\n2. Acerca el equipo al router y prueba otra red (datos del teléfono).\n3. Reinicia el equipo y el router.\n4. Revisa que la fecha del equipo sea la correcta.\nSi otros aparatos sí entran a la red, el fallo está en este equipo.`,
  },
  {
    test: (q) => /lento|traba|no responde|congelad/.test(q),
    text: (name) =>
      `Para tu ${name}, si va lento o se traba:\n1. Reinícialo y deja que termine las actualizaciones pendientes.\n2. Cierra aplicaciones que no estés usando.\n3. Revisa que quede espacio libre de almacenamiento.\n4. Si se calienta mucho, apágalo y deja que enfríe.\nDime en qué momento se traba (al prender, al abrir una app, al imprimir).`,
  },
];

export function getAssistantReply(selection, message) {
  const { product, brand, model } = selection;
  const name = `${product.noun} ${brand.name} ${model.code}`;
  const q = norm(message);
  const found = cases.find((item) => item.test(q));
  if (found) return found.text(name);
  return `Sobre tu ${name}, empecemos por esto:\n1. Anota desde cuándo pasa y si hubo un corte de energía o un golpe.\n2. Reinicia: desconéctalo 5 minutos y vuelve a conectar.\n3. Revisa cables, filtros, puertas o un código en pantalla.\nCuéntame el síntoma con más detalle (ruido, olor, luz o código) y te indico el siguiente paso.`;
}
