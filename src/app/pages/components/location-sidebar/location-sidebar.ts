import { Component, EventEmitter, Input, Output } from '@angular/core';
import { location as LocationModel } from '../../../core/services/markers';

@Component({
  selector: 'app-location-sidebar',
  templateUrl: './location-sidebar.html',
   styles: [`
    .fixed.left-6 {
      animation: floatIn 0.4s ease-out;
    }

    @keyframes floatIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .hide-scrollbar {
      scrollbar-width: none;
      -ms-overflow-style: none;
    }

    .hide-scrollbar::-webkit-scrollbar {
      display: none;
    }
  `],
})
export class LocationSidebar {
  @Input() locations: LocationModel[] = [];
  @Input() selectedLocation: LocationModel | null = null;
  @Output() selectLocation = new EventEmitter<LocationModel>();

  onSelect(loc: LocationModel) {
    this.selectLocation.emit(loc);
  }
  categoryLabel(loc: LocationModel): string {
    const cats = loc?.categoria;
    if (!cats || !cats.length) return '';
    const first = cats[0] as any;
    if (typeof first === 'string') {
      return (cats as unknown as string[]).join(', ');
    }
    if (first?.name || first?.label) {
      return (cats as any[]).map((c) => c.name ?? c.label ?? '').filter(Boolean).join(', ');
    }
    try {
      return (cats as any[]).map((c) => String(c)).join(', ');
    } catch {
      return JSON.stringify(cats);
    }
  }

  shortDesc(loc: LocationModel, max = 80) {
    const d = loc?.descripcion ?? '';
    return d.length > max ? d.slice(0, max).trim() + '…' : d;
  }
}
