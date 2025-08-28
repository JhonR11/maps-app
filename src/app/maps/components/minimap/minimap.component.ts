import { AfterViewInit, Component, ElementRef, input, viewChild } from '@angular/core';
import mapboxgl from 'mapbox-gl';
import { environment } from '../../../../environments/environment.development';


mapboxgl.accessToken = environment.mapbox_key
@Component({
  selector: 'app-minimap',
  imports: [],
  templateUrl: './minimap.component.html',
  styles:`
  div{
    width: 100%;
    height: 260px;
  }
  `
})
export class MinimapComponent implements AfterViewInit{

  lngLat=input.required<{lng: number, lat: number}>()
  divElement = viewChild<ElementRef>('map');
  zoom=input<number>(14)


  async ngAfterViewInit() {

    if (!this.divElement()?.nativeElement) return;

    await new Promise((resolve) => setTimeout(resolve, 80));

    const element = this.divElement()!.nativeElement;

    const map = new mapboxgl.Map({
      container: element, // container ID
      style: 'mapbox://styles/mapbox/streets-v12', // style URL
      center: this.lngLat(), // starting position [lng, lat]
      zoom: this.zoom(), // starting zoom
      interactive:false
    });

    new mapboxgl.Marker().setLngLat(this.lngLat()).addTo(map)


  }

 }
