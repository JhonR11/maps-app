import {
  AfterViewInit,
  Component,
  ElementRef,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import mapboxgl from 'mapbox-gl';
import { environment } from '../../../environments/environment.development';
import { DecimalPipe, JsonPipe } from '@angular/common';
import { location, MarkersServices } from '../../core/services/markers';
import { Modal } from "../../shared/components/modal/modal";
import { single } from 'rxjs';
import { LocationSidebar } from "../components/location-sidebar/location-sidebar";
import { LoginModal } from "../components/login-modal/login-modal";
import { KuulaModal } from "../components/kuula-modal/kuula-modal";
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

mapboxgl.accessToken = environment.mapbox_key;

@Component({
  selector: 'app-fullscreen-map-page',
  imports: [Modal, LocationSidebar, LoginModal, KuulaModal],
  templateUrl: './fullscreen-map-page.component.html',
  styles: `
    div {
      width: 100vw;
      height: calc(100vh - 64px);
    }
      @keyframes pulse-glow {
    0% {
      box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
    }
    70% {
      box-shadow: 0 0 0 15px rgba(59, 130, 246, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
    }
  }

  .animate-pulse-glow {
    animation: pulse-glow 2s infinite;
  }


    #controls {
      background-color: white;
      padding: 10px;
      border-radius: 5px;
      position: fixed;
      bottom: 25px;
      right: 20px;
      z-index: 9999;
      box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
      border: 1px solid #e2e8f0;
      width: 250px;
    }
  `,
})


  
export class FullscreenMapPageComponent implements AfterViewInit {

  openTour(url: string) {
  this.kuulaUrl.set(url);
}



  isLoading = signal(false);
  userMarker: mapboxgl.Marker | null = null;


  divElement = viewChild<ElementRef>('map');
  map = signal<mapboxgl.Map | null>(null);
  zoom = signal(19);
  coordinates = signal({
    lng: -73.24728688772613,
    lat: 10.464822881762242,
  });
  

  locationSelected = signal<location|null>(null)
  modalOpen = signal<boolean>(false)

  locations = signal<location[]>([])
  private markerService = inject(MarkersServices)
  private mapMarkers: mapboxgl.Marker[] = []

  private sanitizer = inject(DomSanitizer);

  kuulaUrl = signal<string | null>(null);


  constructor() {
    effect(() => {
      const map = this.map();
      const locs = this.locations();

      if (!map) return;

      this.mapMarkers.forEach((m) => m.remove());
      this.mapMarkers = [];


      locs.forEach((loc) => {
        const marker = new mapboxgl.Marker({ color: 'red' })
          .setLngLat([loc.lng, loc.lat])
          .setPopup(new mapboxgl.Popup().setHTML(`<b>${loc.title}</b>`))
          .addTo(map);
          marker.getElement().addEventListener('click',()=>{
            this.locationSelected.set(loc)
            this.modalOpen.set(true)
          })

        this.mapMarkers.push(marker);

        // Mostrar solo las ubicaciones de categoría "Restaurante"
        // const restaurantes = this.markerService.getByCategoria('Restaurante');
        // this.locations.set(restaurantes);

      });
    });
  }

  zoomEffect = effect(() => {
    if (!this.map()) return;
    this.map()?.setZoom(this.zoom());
  });

  async ngAfterViewInit() {
  if (!this.divElement()?.nativeElement) return;
  await new Promise((resolve) => setTimeout(resolve, 80));

  const element = this.divElement()!.nativeElement;
  const { lat, lng } = this.coordinates();

  const map = new mapboxgl.Map({
    container: element,
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [lng, lat],
    zoom: this.zoom(),
    pitch: 60,
    bearing: -17.6,
    antialias: true,
  });

  //Estilos del mapbox
  map.on('style.load', () => {
    map.addLayer({
      id: 'add-3d-buildings',
      source: 'composite',
      'source-layer': 'building',
      filter: ['==', 'extrude', 'true'],
      type: 'fill-extrusion',
      minzoom: 15,
      paint: {
        'fill-extrusion-color': '#aaa',
        'fill-extrusion-height': [
          'interpolate',
          ['linear'],
          ['zoom'],
          15,
          0,
          15.05,
          ['get', 'height'],
        ],
        'fill-extrusion-base': [
          'interpolate',
          ['linear'],
          ['zoom'],
          15,
          0,
          15.05,
          ['get', 'min_height'],
        ],
        'fill-extrusion-opacity': 0.6,
      },
    });
  });

  this.mapListeners(map);
  const data = this.markerService.getLocations();
  this.locations.set(data);
}


  mapListeners(map: mapboxgl.Map) {
    map.on('zoomend', (event) => {
      this.zoom.set(event.target.getZoom());
    });

    map.on('moveend', () => {
      const center = map.getCenter();
      this.coordinates.set(center);
    });

    map.addControl(new mapboxgl.FullscreenControl());
    map.addControl(new mapboxgl.NavigationControl());
    map.addControl(new mapboxgl.ScaleControl());

    this.map.set(map);
  }

  async traceRoute() {
  const map = this.map();
  const selected = this.locationSelected();

  if (!map || !selected) return;


  this.modalOpen.set(false);


  this.isLoading.set(true);


  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const userCoords: [number, number] = [
        position.coords.longitude,
        position.coords.latitude,
      ];
      const destCoords: [number, number] = [selected.lng, selected.lat];

      try {

        const res = await fetch(
          `https://api.mapbox.com/directions/v5/mapbox/driving/${userCoords[0]},${userCoords[1]};${destCoords[0]},${destCoords[1]}?geometries=geojson&overview=full&access_token=${mapboxgl.accessToken}`
        );
        const data = await res.json();

        if (!data.routes?.length) {
          console.error('No se encontró una ruta válida');
          return;
        }

        const route = data.routes[0].geometry;

        if (map.getLayer('route')) {
          map.removeLayer('route');
          map.removeSource('route');
        }
        map.addSource('route', {
          type: 'geojson',
          data: {
            type: 'Feature',
            geometry: route,
            properties: {},
          },
        });

        map.addLayer({
          id: 'route',
          type: 'line',
          source: 'route',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: { 'line-color': '#1d4ed8', 'line-width': 5 },
        });

        if (!this.userMarker) {
          this.userMarker = new mapboxgl.Marker({ color: '#1d4ed8' })
            .setLngLat(userCoords)
            .setPopup(new mapboxgl.Popup().setHTML('<b>Tu ubicación</b>'))
            .addTo(map);
        } else {
          this.userMarker.setLngLat(userCoords);
        }
        const bounds = new mapboxgl.LngLatBounds();
        bounds.extend(userCoords).extend(destCoords);
        setTimeout(() => {
          map.fitBounds(bounds, { padding: 100, duration: 1200 });
        }, 300);
      } catch (err) {
        console.error('Error al trazar la ruta:', err);
      } finally {
        this.isLoading.set(false);
      }
    },
    (error) => {
      console.error('Error obteniendo ubicación:', error);
      this.isLoading.set(false);
      alert('No se pudo obtener tu ubicación.');
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
  } 

  focusLocation(loc: location) {
  const map = this.map();
  if (!map) return;
  map.flyTo({
    center: [loc.lng, loc.lat],
    zoom: 20,
    essential: true,
    speed: 1.2,
    curve: 1.4,
  });
  const marker = this.mapMarkers.find(
    (m) => m.getLngLat().lng === loc.lng && m.getLngLat().lat === loc.lat
  );

  if (marker) {
    const popup = marker.getPopup();
    if (popup) popup.addTo(map);
  }
  this.locationSelected.set(loc);
  this.modalOpen.set(false); // por si había un modal abierto
}

centerOnUser() {
  const map = this.map();
  if (!map) return;

  if (!navigator.geolocation) {
    alert('Tu navegador no soporta geolocalización');
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const userCoords: [number, number] = [
        pos.coords.longitude,
        pos.coords.latitude,
      ];

      // Centrar el mapa en la ubicación actual
      map.flyTo({
        center: userCoords,
        zoom: 19,
        essential: true,
      });

      if (!this.userMarker) {
        this.userMarker = new mapboxgl.Marker({
          color: '#2563eb',
        })
          .setLngLat(userCoords)
          .setPopup(new mapboxgl.Popup().setHTML('<b>Tu ubicación</b>'))
          .addTo(map);
      } else {
        this.userMarker.setLngLat(userCoords);
      }
    },
    (err) => {
      console.error('Error obteniendo ubicación', err);
      alert('No se pudo obtener tu ubicación.');
    },
    {
      enableHighAccuracy: true,
      timeout: 5000,
    }
  );
}




}
