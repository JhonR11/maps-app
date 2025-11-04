import { Component, EventEmitter, input, output, Output, signal } from '@angular/core';
import { location } from '../../../core/services/markers';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.html',
})
export class Modal {

  location = input<location | null>(null);
  close = output<void>();
  onRoute= output<void>();
  isLoading = input(false); 
  
  Open=signal(true)

  closeModal(){
    this.Open.set(false)
    this.close.emit()
  }
  onOverlayClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (target.classList.contains('modal-overlay')) {
      this.closeModal();
    }
  }

}
