import { Component, signal } from '@angular/core';
import { v4 as uuid} from 'uuid'
import { MinimapComponent } from "../../maps/components/minimap/minimap.component";
interface HouseProperty {
  id: string;
  name: string;
  description: string;
  price: number;
  lngLat: { lng: number; lat: number };
  tags: string[];
}

@Component({
  selector: 'app-houses-page',
  imports: [MinimapComponent],
  templateUrl: './houses-page.component.html',
})
export class HousesPageComponent {


  houses = signal<HouseProperty[]>([


    {
      id: uuid(),
      name: 'Frutas y Verduras Johan E.',
      description:
        'Punto de venta de frutas y verduras frescas – Johan E.',
      price: 500_000,
      lngLat: { lng: -73.24718490989358, lat: 10.465071215794754 },
      tags: ['Frutas', 'Víveres'],
    },
    {
      id: uuid(),
      name: 'Café Puro Almendra Tropical La De La Bienvenida A Deposito J',
      description:
        'Café Puro Almendra Tropical – Aromas locales y ambiente acogedor.',
      price: 750_000,
      lngLat: { lng: -73.24793113347056, lat: 10.46565506980023 },
      tags: ['Víveres'],
    },
    {
      id: uuid(),
      name: 'Restaurante Mamicha',
      description:
        'Elegante propiedad con acabados de lujo y un diseño arquitectónico moderno.',
      price: 1_200_000,
      lngLat: { lng: -73.24780837026681, lat: 10.46542129904548 },
      tags: ['Restaurante'],
    },
    {
      id: uuid(),
      name: 'Pvt Distraves',
      description:
        'Pvt Distraves – Distribuidor de productos cárnicos.',
      price: 950_000,
      lngLat: { lng: -73.24786481665986, lat:10.465323102830858  },
      tags: ['Carnes'],
    },
  ]);
}


