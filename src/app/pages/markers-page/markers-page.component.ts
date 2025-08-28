import { AfterViewInit, Component, ElementRef, signal, viewChild } from '@angular/core';
import mapboxgl, { LngLatLike } from 'mapbox-gl'; // or "const mapboxgl = require('mapbox-gl');"
import { environment } from '../../../environments/environment.development';
import {v4 as UUIDV4} from 'uuid'
import { JsonPipe } from '@angular/common';

interface Marker {
  id: string
  mapboxMarker: mapboxgl.Marker
}

mapboxgl.accessToken = environment.mapbox_key
@Component({
  selector: 'app-markers-page',
  imports: [JsonPipe],
  templateUrl: './markers-page.component.html',
})
export class MarkersPageComponent implements AfterViewInit{

  // Señales
  divElement = viewChild<ElementRef>('map');
  map = signal<mapboxgl.Map | null>(null);
  markers = signal<Marker[]>([])
    
    async ngAfterViewInit() {
    if (!this.divElement()?.nativeElement) return;

    await new Promise((resolve) => setTimeout(resolve, 80));

    const element = this.divElement()!.nativeElement;


    const map = new mapboxgl.Map({
      container: element, // container ID
      style: 'mapbox://styles/mapbox/streets-v12', // style URL
      center: [-74.20160812056628, 11.23544371268144], // starting position [lng, lat]
      zoom: 14, // starting zoom
    });

    // const marker = new mapboxgl.Marker({
    //   draggable: false,
    //   color: 'red'
    // })
    // .setLngLat(this.mapClick(event))
    // .addTo(map)

    // marker.on('dragend',(event)=>{(
    //   console.log(event)
    // )})
    this.mapListeners(map);
  }

  mapListeners(map: mapboxgl.Map){
    console.log('object')
    map.on('click',(event)=> this.mapClick(event))

    


    //instancia al mapa
    this.map.set(map)
  }

  mapClick(event: mapboxgl.MapMouseEvent){

    if(!this.map())return
    const map = this.map()!
    
    const color = '#xxxxxx'.replace(/x/g, (y) =>
    ((Math.random() * 16) | 0).toString(16));

     const marker = new mapboxgl.Marker({
        draggable: false,
        color: color
      }).setLngLat(event.lngLat).addTo(map)
    
      const newMarker: Marker={
      id:UUIDV4(),
      mapboxMarker: marker

    }
    this.markers.set([newMarker, ...this.markers()])
    console.log(this.markers())
  }
  flytoMarker(lngLat:LngLatLike){
    if(!this.map()) return


    this.map()?.flyTo({
      center:lngLat
    })
  }

  deleteMarker(marker:Marker){
    if(!this.map())return
    const map = this.map()!
    
    
    marker.mapboxMarker.remove()

    this.markers.set(this.markers().filter((m)=>m.id!==marker.id))
  }
}
