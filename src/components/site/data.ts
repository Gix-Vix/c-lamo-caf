export const NAV = [
  { id: "inicio", label: "Inicio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "menu", label: "Menú" },
  { id: "resenas", label: "Reseñas" },
  { id: "ubicacion", label: "Ubicación" },
  { id: "pedidos", label: "Pedidos" },
];

export const MENU = [
  {
    categoria: "Café de Especialidad",
    icon: "coffee",
    items: [
      { nombre: "Espresso", desc: "Doble shot de grano de especialidad, notas a cacao y frutos rojos.", precio: 45 },
      { nombre: "Latte artesanal", desc: "Espresso con leche texturizada y arte latte.", precio: 65 },
      { nombre: "Flat White", desc: "Más café, menos leche: sedoso y concentrado.", precio: 62 },
      { nombre: "Métodos (V60 / Chemex)", desc: "Extracción manual que resalta el origen del grano.", precio: 75 },
    ],
  },
  {
    categoria: "Tés Artesanales",
    icon: "leaf",
    items: [
      { nombre: "Tés de hoja suelta", desc: "Selección de negros, verdes y herbales.", precio: 50 },
      { nombre: "Chai latte especiado", desc: "Canela, cardamomo y jengibre con leche.", precio: 68 },
      { nombre: "Matcha ceremonial", desc: "Matcha japonés batido, solo o en latte.", precio: 80 },
    ],
  },
  {
    categoria: "Desayunos y Brunch",
    icon: "egg",
    items: [
      { nombre: "Chilaquiles", desc: "Rojos o verdes, con huevo o pollo, crema y queso.", precio: 125 },
      { nombre: "Avocado Toast", desc: "Pan de masa madre, aguacate, huevo pochado y semillas.", precio: 135 },
      { nombre: "Sándwich artesanal", desc: "Pan horneado en casa con ingredientes frescos.", precio: 120 },
      { nombre: "Bowl vegetariano y orgánico", desc: "Granos, vegetales de temporada y aderezo de la casa.", precio: 130 },
    ],
  },
  {
    categoria: "Repostería y Panadería",
    icon: "croissant",
    items: [
      { nombre: "Pan dulce artesanal", desc: "Horneado cada mañana: conchas, roles y más.", precio: 38 },
      { nombre: "Galletas de la casa", desc: "Chispas de chocolate, avena y temporada.", precio: 35 },
      { nombre: "Postre de la casa", desc: "Pregunta por el pastel o tarta del día.", precio: 75 },
    ],
  },
] as const;

export const RESENAS = [
  { nombre: "Mariana G.", texto: "El café es buenísimo y los lattes tienen un sabor increíble. De los mejores de Zapopan.", tema: "Sabor" },
  { nombre: "Luis R.", texto: "Ambiente cálido, acogedor y tranquilo. Perfecto para trabajar en laptop o platicar un rato.", tema: "Ambiente" },
  { nombre: "Sofía M.", texto: "El personal es sumamente amable y siempre te recomienda la mejor bebida según tus gustos.", tema: "Servicio" },
];

export const HORARIOS = [
  { dia: "Lunes a viernes", hora: "7:30 – 20:30 hrs" },
  { dia: "Sábados", hora: "8:00 – 14:00 hrs" },
  { dia: "Domingos", hora: "Cerrado" },
];

export const DIRECCION = "Av. Rafael Sanzio 711-B, Arcos de Guadalupe, 45037 Zapopan, Jalisco";
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Cálamo Cafetería de Especialidad, " + DIRECCION)}`;
