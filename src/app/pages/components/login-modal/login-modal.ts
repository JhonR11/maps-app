import { CommonModule } from '@angular/common';
import { Component, EventEmitter, input, Output, output, signal } from '@angular/core';

@Component({
  selector: 'app-login-modal',
  imports: [CommonModule ],
  templateUrl: './login-modal.html',
  styles:[`
    @keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

  .animate-fadeIn {
    animation: fadeIn 0.4s ease-out;
  }

    `]
})
export class LoginModal {
  Open=input(true)
  @Output() close = new EventEmitter<void>();


  closeModal(){
    this.close.emit()
  }
}
