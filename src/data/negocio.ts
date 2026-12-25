// Datos del negocio y del menú. Para cambiar un precio, edita `valor` dentro de `precios`.
// Un platillo con dos tamaños lleva dos precios con su `etiqueta` (por ejemplo Media y Grande).
export const negocio = {
  nombre: "Mi Lindo Guadalajara",
  giro: "Menudería y antojitos mexicanos",
  lema: "Ven y disfruta",
  telefono: "(686) 309 51 89",
  telefonoE164: "+526863095189",
  horarioDias: "Lunes a domingo",
  horario: "7:00 a.m. a 1:00 p.m.",
  llamar: "Llama y recoge",
};

export type Precio = { etiqueta?: string; valor: string };

export const platillos: {
  nombre: string;
  nota: string;
  imagen: string;
  alt: string;
  precios: Precio[];
}[] = [
  {
    nombre: "Birria de res",
    nota: "Orden y media orden",
    imagen: "birria",
    alt: "Plato de birria de res con cebolla y cilantro",
    precios: [
      { etiqueta: "Media orden", valor: "$160" },
      { etiqueta: "Orden", valor: "$220" },
    ],
  },
  {
    nombre: "Quesabirria",
    nota: "Harina o maíz",
    imagen: "quesabirria",
    alt: "Quesabirria dorada con queso derretido",
    precios: [{ valor: "$80" }],
  },
  {
    nombre: "Tacos doraditos de birria",
    nota: "Precio por taco",
    imagen: "tacos",
    alt: "Tacos doraditos de birria con consomé",
    precios: [{ valor: "$40" }],
  },
  {
    nombre: "Menudo rojo",
    nota: "",
    imagen: "menudo-rojo",
    alt: "Tazón de menudo rojo con cebolla y cilantro",
    precios: [
      { etiqueta: "Media orden", valor: "$160" },
      { etiqueta: "Orden", valor: "$190" },
    ],
  },
  {
    nombre: "Menudo blanco",
    nota: "",
    imagen: "menudo-blanco",
    alt: "Tazón de menudo blanco con cebolla y cilantro",
    precios: [
      { etiqueta: "Media orden", valor: "$160" },
      { etiqueta: "Orden", valor: "$190" },
    ],
  },
];

export const antojos: { nombre: string; precios: Precio[] }[] = [
  { nombre: "Torta de birria", precios: [{ valor: "$135" }] },
];

export const bebidas: { nombre: string; precios: Precio[] }[] = [
  { nombre: "Soda", precios: [{ valor: "$45" }] },
  { nombre: "Café", precios: [{ valor: "$40" }] },
  {
    nombre: "Agua",
    precios: [
      { etiqueta: "Chica", valor: "$40" },
      { etiqueta: "Grande", valor: "$55" },
    ],
  },
];
