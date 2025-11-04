import { Injectable } from '@angular/core';


export const Categorias = Object.freeze({
  CARNES: 'Carnes',
  PESCADO: 'Pescado',
  VIVERES: 'Víveres',
  VERDURAS: 'Verduras',
  QUESOS: 'Quesos',
  REFRESCOS: 'Refrescos',
  PLASTICOS: 'Plásticos',
  PLATANOS: 'Plátanos',
  POLLOS: 'Pollos',
  ELECTRODOMESTICOS: 'Electrodomésticos',
  BODEGA: 'Bodega',
  AVES: 'Aves',
  CUARTO_FRIO: 'Cuarto Frío',
  SIERRA: 'Sierra',
  VENTA: 'Venta',
  HUESO: 'Hueso',
  MESAS: 'Mesas',
  DEMERITO: 'Demerito',
  BALAS: 'Balas',
  CUARTO_ELECTRICO: 'Cuarto Eléctrico',
  ADMINISTRACION: 'Administración',
  ENFERMERIA: 'Enfermería',
  RESTAURANTE: 'Restaurante',
  REPOSTERIA: 'Repostería',
  ROPA: 'Ropa',
  ABARROTES: 'Abarrotes',
  FRUTAS: 'Frutas',
  HUEVOS: 'Huevos',
  JUEGOS_AZAR: 'Juegos de Azar',
  TRITURADORA: 'Trituradora',
  CACHARRERIA: 'Cacharrería',
  DROGUERIA: 'Droguería',
  VETERINARIOS: 'Veterinarios',
  CONFITERIA: 'Confitería',
  ESTANCO: 'Estanco',
});

export type CategoriaType = (typeof Categorias)[keyof typeof Categorias];

export interface Comentario {
  autor: string;
  texto: string;
  calificacion: number; // de 1 a 5
}

export interface location {
  title: string;
  lng: number;
  lat: number;
  categoria: CategoriaType[];
  descripcion: string;
  imagen: string;
  calificacion: number; // promedio general
  galeria: string[];
  comentarios: Comentario[];
}

@Injectable({
  providedIn: 'root',
})
export class MarkersServices {
  private ubicaciones: location[] =
    [
    {
      "lat": 10.465300891265988,
      "lng": -73.24683460185565,
      "title": "Plásticos y Desechables Donde Krlos",
      "categoria": ["Plásticos"],
      "descripcion": "Venta de productos plásticos, desechables y utensilios para el hogar.",
      "imagen": "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxTuW-uxnHRIYkBlUhQqViyHTHHiz7umMW3C8w3cpeQiQa7hXuipizHdJ7CfzclXtHOnR-Xg7j9wYppsNEgDnsjVixkl8s5e9L2_csFhuHRmhFaEaE2d9WSKd3JSTiP-yHS2563Bg=w408-h306-k-no",
      "calificacion": 4.3,
      "galeria": [
        "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxTuW-uxnHRIYkBlUhQqViyHTHHiz7umMW3C8w3cpeQiQa7hXuipizHdJ7CfzclXtHOnR-Xg7j9wYppsNEgDnsjVixkl8s5e9L2_csFhuHRmhFaEaE2d9WSKd3JSTiP-yHS2563Bg=w408-h306-k-no",
        "https://www.google.com/maps/place/Pl%C3%A1sticos+y+Desechables+Donde+Krlos/@10.4653857,-73.2468397,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICclYKb6AE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAG0ilSxFSYbHTctEZdljAHu0Ok6ijVnfNOY7sdB3wGRFYQi6COBnOJFU1O-DEDHNTd2T0vXUUt20Htl8fVt0uni63Zt3kaHG9CjGXSQ-9NfIoTI6ImFpyQqp9bXeRfiFScekA16dk7HtYA%3Dw203-h152-k-no!7i4032!8i3024!4m7!3m6!1s0x8e8ab9998fb52aad:0x712e3597b99c9942!8m2!3d10.4652944!4d-73.2468644!10e5!16s%2Fg%2F11fd4gmlkk?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D#"
      ],
      "comentarios": [
        { "autor": "María", "texto": "Excelente atención y buenos precios.", "calificacion": 5 },
        { "autor": "Pedro", "texto": "A veces falta stock.", "calificacion": 3 }
      ]
    },
    {
      "lat": 10.465716311526034,
      "lng": -73.24670183250998,
      "title": "Provisiones Toño",
      "categoria": ["Víveres"],
      "descripcion": "Tienda de víveres con productos de la canasta familiar y atención amable.",
      "imagen": "https://i.postimg.cc/BZ1QjjK0/Captura-desde-2025-10-26-19-15-38.png",
      "calificacion": 4.7,
      "galeria": [
        "https://www.google.com/maps/place/Provisiones+To%C3%B1o/@10.4656806,-73.2466006,3a,75y,277.8h,90t/data=!3m7!1e1!3m5!1s8hrUcUhKXP-BFNmfAdIKkg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0%26panoid%3D8hrUcUhKXP-BFNmfAdIKkg%26yaw%3D277.7974!7i13312!8i6656!4m7!3m6!1s0x8e8ab9bc00274b99:0x4068536be0fc2abf!8m2!3d10.4657012!4d-73.2467328!10e5!16s%2Fg%2F11fx8hcqqb?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D#"
      ],
      "comentarios": [
        { "autor": "Laura", "texto": "Muy buenos productos y frescos.", "calificacion": 5 },
        { "autor": "Carlos", "texto": "Un poco costoso, pero vale la pena.", "calificacion": 4 }
      ]
    },
    {
      "lat": 10.465769722665138,
      "lng": -73.24672463127868,
      "title": "Provisiones Sharith - La 15",
      "categoria": ["Víveres"],
      "descripcion": "Tienda de víveres – Provisiones Sharith ubicada en La 15.",
      "imagen": "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=8hrUcUhKXP-BFNmfAdIKkg&cb_client=search.gws-prod.gps&w=408&h=240&yaw=313.15262&pitch=0&thumbfov=100",
      "calificacion": 4.5,
      "galeria": [
        "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=8hrUcUhKXP-BFNmfAdIKkg&cb_client=search.gws-prod.gps&w=408&h=240&yaw=313.15262&pitch=0&thumbfov=100"
      ],
      "comentarios": [
        { "autor": "Sofía", "texto": "Buen surtido, atienden rápido.", "calificacion": 4 },
        { "autor": "Juan", "texto": "Falta variedad de marcas, pero lo básico está.", "calificacion": 5 }
      ]
    },
    {
      "lat": 10.466423843480088,
      "lng": -73.24653620609806,
      "title": "La Cosechita del Campo",
      "categoria": ["Víveres"],
      "descripcion": "Tienda de frutas, verduras y productos agrícolas de campo.",
      "imagen": "https://i.postimg.cc/mk01zrCC/Captura-desde-2025-10-26-22-59-47.png",
      
      "calificacion": 4.6,
      "galeria": [
        "https://www.rentingcolombia.com/hs-fs/hubfs/Imagen%20destacada-Camiones%20de%20alimentos.jpg?width=850&height=350&name=Imagen%20destacada-Camiones%20de%20alimentos.jpg",
        "https://thumbs.dreamstime.com/b/cami%C3%B3n-cargado-de-frutas-en-las-calles-pefkohori-grecia-agosto-que-lleva-la-playa-161090574.jpg",
        "https://previews.123rf.com/images/format35/format351312/format35131200066/24745038-truck-full-of-fresh-ripe-pineapples-at-the-fruit-market.jpg"
      ],
      "comentarios": [
        { "autor": "Marcela", "texto": "Frutas frescas todos los días.", "calificacion": 5 },
        { "autor": "Luis", "texto": "El precio subió un poco últimamente.", "calificacion": 4 }
      ]
    },
    {
      "lat": 10.46625452783952,
      "lng": -73.24689120800325,
      "title": "Gvalenzuela",
      "categoria": ["Víveres"],
      "descripcion": "Negocio local de víveres bajo el nombre Gvalenzuela.",
      "imagen": "https://i.postimg.cc/L5zgPpTj/Captura-desde-2025-10-26-23-02-31.png",
      "calificacion": 4.4,
      "galeria": [
        "https://www.sosep.gob.gt/wp-content/uploads/2020/12/Agradecimiento.jpg",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy7stOKrKBkC_OvGYmJ3s-hpje8YM6mSXM2A&s",
        "https://elmen.pe/wp-content/uploads/2020/04/7-1-1.jpg"
      ],
      "comentarios": [
        { "autor": "Ana", "texto": "Buena ubicación y acceso.", "calificacion": 4 },
        { "autor": "Diego", "texto": "Poco estacionamiento.", "calificacion": 5 }
      ]
    },
    {
      "lat": 10.466102207406534,
      "lng": -73.24712523074591,
      "title": "Provisiones El Triunfo O. S",
      "categoria": ["Víveres"],
      "descripcion": "Punto de abastecimiento de víveres – El Triunfo.",
      "imagen": "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=yix8TXkbHMr9XdHNwtF0LQ&cb_client=search.gws-prod.gps&w=408&h=240&yaw=127.94628&pitch=0&thumbfov=100",
      
      "calificacion": 4.2,
      "galeria": [
        "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=yix8TXkbHMr9XdHNwtF0LQ&cb_client=search.gws-prod.gps&w=408&h=240&yaw=127.94628&pitch=0&thumbfov=100"
      ],
      "comentarios": [
        { "autor": "Paula", "texto": "Buen servicio pero podrían mejorar el surtido.", "calificacion": 4 },
        { "autor": "Rafael", "texto": "Los precios subieron este mes.", "calificacion": 4 }
      ]
    },
    {
    "lat": 10.465071215794754,
    "lng": -73.24718490989358,
    "title": "Frutas y Verduras Johan E.",
    "categoria": ["Frutas", "Víveres"],
    "descripcion": "Punto de venta de frutas y verduras frescas – Johan E.",
    "imagen": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA3xOlOAo0oAklJctTcwNLFz9_IZPgggGi9g&s",
    "calificacion": 4.5,
    "galeria": [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgnvTJejuh4x3S84yDXXMcTOcXtn8vt8MEcLAto62I2R0-J5PRFvaQp1_ZhZFqLWVQx1E&usqp=CAU",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcOB2dRn8afU4w3WecRJ6C6-2gEoOlMV1CBGBx5aJPj4NnuwtRZtuOkhslm-CbLoT7egE&usqp=CAU"
    ],
    "comentarios": [
      { "autor": "Natalia", "texto": "Gran surtido y buen precio.", "calificacion": 5 },
      { "autor": "Esteban", "texto": "Las frutas muy frescas, volveré.", "calificacion": 4 },
      { "autor": "Alfredo Maestre", "texto": "La atencion estuvo regular, que puedo decir", "calificacion": 3 },
      { "autor": "Esteban", "texto": "Las frutas muy frescas.", "calificacion": 3 }
    ]
  },
  {
    "lat": 10.4659861536934,
    "lng": -73.24731969090276,
    "title": "Quesera Santa Ana",
    "categoria": ["Quesos"],
    "descripcion": "Quesería tradicional de Valledupar – Quesera Santa Ana.",
    "imagen": "https://www.google.com/maps/place/Quesera+Santa+Ana/@10.4660787,-73.2474072,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICkrdf0Bg!2e10!3e12!6s%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAG0ilSwYrxvUwaMphVxzJh_jeHZC7-h7k73qHKNRzmwoDZmWIgW9m7dZr_haDCqe-6byjiKRLtGmMeRMkncmah5_lj90njnKvKvi2XP0jLoI8xOHU2GICaduDgAWZPzBotK74NTKWhYG%3Dw152-h86-k-no!7i3264!8i1836!4m7!3m6!1s0x8e8ab94815c30a2d:0x12078fa21cfc62ac!8m2!3d10.4660106!4d-73.2473625!10e5!16s%2Fg%2F11gjgrmv_x?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D#",
    
    "calificacion": 4.4,
    "galeria": [
      "https://www.google.com/maps/place/Quesera+Santa+Ana/@10.4660787,-73.2474072,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICkrdf0Bg!2e10!3e12!6s%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAG0ilSwYrxvUwaMphVxzJh_jeHZC7-h7k73qHKNRzmwoDZmWIgW9m7dZr_haDCqe-6byjiKRLtGmMeRMkncmah5_lj90njnKvKvi2XP0jLoI8xOHU2GICaduDgAWZPzBotK74NTKWhYG%3Dw152-h86-k-no!7i3264!8i1836!4m7!3m6!1s0x8e8ab94815c30a2d:0x12078fa21cfc62ac!8m2!3d10.4660106!4d-73.2473625!10e5!16s%2Fg%2F11gjgrmv_x?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D#"
    ],
    "comentarios": [
      { "autor": "Belén", "texto": "Quesos muy sabrosos y frescos.", "calificacion": 5 },
      { "autor": "Javier", "texto": "Buen precio pero pocas variedades.", "calificacion": 4 }
    ]
  },
  {
    "lat": 10.46566700576192,
    "lng": -73.2478185817674,
    "title": "Confitería Jerusalén",
    "categoria": ["Confitería"],
    "descripcion": "Dulcería y confitería – Confitería Jerusalén.",
    "imagen": "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=DvPNBM_gic44F-aPJqT9UA&cb_client=search.gws-prod.gps&w=408&h=240&yaw=138.01418&pitch=0&thumbfov=100",
    
    "calificacion": 4.3,
    "galeria": [
      "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=DvPNBM_gic44F-aPJqT9UA&cb_client=search.gws-prod.gps&w=408&h=240&yaw=138.01418&pitch=0&thumbfov=100"
    ],
    "comentarios": [
      { "autor": "Lorena", "texto": "Excelente variedad de dulces.", "calificacion": 5 },
      { "autor": "Germán", "texto": "Buen servicio, podrían ampliar horario.", "calificacion": 4 }
    ]
  },
  {
    "lat": 10.46542129904548,
    "lng": -73.24780837026681,
    "title": "Restaurante Mamicha",
    "categoria": ["Restaurante"],
    "descripcion": "Restaurante Mamicha – Comida típica y casera.",
    "imagen": "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=hR-8QTm6qDLhG_KPnL6exA&cb_client=search.gws-prod.gps&w=408&h=240&yaw=61.27788&pitch=0&thumbfov=100",
    "calificacion": 4.6,
    "galeria": [
      "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=hR-8QTm6qDLhG_KPnL6exA&cb_client=search.gws-prod.gps&w=408&h=240&yaw=61.27788&pitch=0&thumbfov=100"
    ],
    "comentarios": [
      { "autor": "María", "texto": "Excelente sazón y atención.", "calificacion": 5 },
      { "autor": "Andrés", "texto": "Muy buena comida, aunque algo demorada.", "calificacion": 4 }
    ]
  },
  {
    "lat": 10.46565506980023,
    "lng": -73.24793113347056,
    "title": "Café Puro Almendra Tropical La De La Bienvenida A Deposito J",
    "categoria": ["Víveres"],
    "descripcion": "Café Puro Almendra Tropical – Aromas locales y ambiente acogedor.",
    "imagen": "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=9J2XPBoZcAuH-0y3RO64qw&cb_client=search.gws-prod.gps&w=408&h=240&yaw=133.40594&pitch=0&thumbfov=100",
    "calificacion": 4.7,
    "galeria": [
      "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=9J2XPBoZcAuH-0y3RO64qw&cb_client=search.gws-prod.gps&w=408&h=240&yaw=133.40594&pitch=0&thumbfov=100"
    ],
    "comentarios": [
      { "autor": "Luisa", "texto": "El café es delicioso, muy recomendado.", "calificacion": 5 },
      { "autor": "Ricardo", "texto": "Buen lugar para relajarse.", "calificacion": 4 }
    ]
  },
  {
    "lat": 10.4646082472888,
    "lng": -73.24740091858473,
    "title": "Restaurante Nelcy",
    "categoria": ["Restaurante"],
    "descripcion": "Restaurante Nelcy – Comidas caseras y atención familiar.",
    "imagen": "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=G91HqlzFty07Jy9MDc2qtg&cb_client=search.gws-prod.gps&w=408&h=240&yaw=62.75382&pitch=0&thumbfov=100",
    "calificacion": 4.4,
    "galeria": [
      "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=G91HqlzFty07Jy9MDc2qtg&cb_client=search.gws-prod.gps&w=408&h=240&yaw=62.75382&pitch=0&thumbfov=100"
    ],
    "comentarios": [
      { "autor": "Carmen", "texto": "Rica comida y ambiente hogareño.", "calificacion": 5 },
      { "autor": "David", "texto": "Porciones pequeñas pero sabrosas.", "calificacion": 4 }
    ]
  },
  {
    "lat": 10.465323102830858,
    "lng": -73.24786481665986,
    "title": "Pvt Distraves",
    "categoria": ["Carnes"],
    "descripcion": "Pvt Distraves – Distribuidor de productos cárnicos.",
    "imagen": "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSx87zK9ORQjFOVkVAJMvhJ0zZQeSJEXGITzIilXURizVazi36UngItiWxv6-qxhX-90cDlq6A18MrCXOLi2HVUu6LAFx7KF6YnlU4_A_bLgLMibr0h9e-QzFqxgcuwcAxdcSCGo=w86-h153-k-no",
    "calificacion": 4.5,
    "galeria": [
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSx87zK9ORQjFOVkVAJMvhJ0zZQeSJEXGITzIilXURizVazi36UngItiWxv6-qxhX-90cDlq6A18MrCXOLi2HVUu6LAFx7KF6YnlU4_A_bLgLMibr0h9e-QzFqxgcuwcAxdcSCGo=w86-h153-k-no",
      "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=900&h=600&pitch=0&panoid=k5wdnYC8lEYENBWpn9EQRA&yaw=50.946255"
    ],
    "comentarios": [
      { "autor": "Fernando", "texto": "Excelente calidad de productos.", "calificacion": 5 },
      { "autor": "Yulieth", "texto": "Precios algo altos pero muy buena carne.", "calificacion": 4 }
    ]
  },
  {
    "lat": 10.465472518648378,
    "lng": -73.24789584046769,
    "title": "Frutos de la Sierra",
    "categoria": ["Frutas"],
    "descripcion": "Frutos de la Sierra – Productos frescos y naturales.",
    "imagen": "https://lh3.googleusercontent.com/p/AF1QipN0Ma8MA0TF-oo56sL_juUSZ4Agw8TRsiBcKF3P=w86-h86-k-no",
    "calificacion": 4.8,
    "galeria": [
      "https://lh3.googleusercontent.com/p/AF1QipN0Ma8MA0TF-oo56sL_juUSZ4Agw8TRsiBcKF3P=w86-h86-k-no",
      "https://lh3.googleusercontent.com/p/AF1QipOs4xGyK6eO4KJtod1yPt8J72ANjYQ-RWHAKNKi=w203-h114-k-no",
      "https://lh3.googleusercontent.com/p/AF1QipPt918ozhCGZRSewOXuKmzuSq0ERXqA_uQR_6FY=w203-h114-k-no",
      "https://lh3.googleusercontent.com/p/AF1QipMst9Zc2R8a_ow65lQNNoue5HjOc2cv-jEPOR0P=w203-h203-k-no"
    ],
    "comentarios": [
      { "autor": "Julio", "texto": "Frutas muy frescas y buen precio.", "calificacion": 5 },
      { "autor": "Andrea", "texto": "Variedad de productos naturales.", "calificacion": 4 }
    ]
  },
  {
    "lat": 10.465070186095852,
    "lng": -73.2476299514096,
    "title": "Supermarket Jaimes Valledupar",
    "categoria": ["Venta"],
    "descripcion": "Supermarket Jaimes – Todo en víveres y abarrotes.",
    "imagen": "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=HMRAi3n9tkkxoyHUOsqQ9Q&cb_client=search.gws-prod.gps&w=408&h=240&yaw=60.92923&pitch=0&thumbfov=100",
    "calificacion": 4.2,
    "galeria": [
      "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=HMRAi3n9tkkxoyHUOsqQ9Q&cb_client=search.gws-prod.gps&w=408&h=240&yaw=60.92923&pitch=0&thumbfov=100"
    ],
    "comentarios": [
      { "autor": "Sofía", "texto": "Buena atención y precios cómodos.", "calificacion": 4 },
      { "autor": "Raúl", "texto": "Variedad aceptable de productos.", "calificacion": 4 }
    ]
  }
  ]


  getLocations(): location[] {
    return this.ubicaciones;
  }

  getByCategoria(categoria: CategoriaType): location[] {
    return this.ubicaciones.filter((loc) => loc.categoria.includes(categoria));
  }

  getByTitulo(titulo: string): location | undefined {
    return this.ubicaciones.find((loc) => loc.title === titulo);
  }
}
