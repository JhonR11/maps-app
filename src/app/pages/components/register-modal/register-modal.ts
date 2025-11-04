import { Component, EventEmitter, input, Output } from '@angular/core';

@Component({
  selector: 'app-register-modal',
  imports: [],
  templateUrl: './register-modal.html',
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

    
    @keyframes border-glow {
      0%, 100% {
        opacity: 0.5;
        transform: scale(1);
      }
      50% {
        opacity: 0.8;
        transform: scale(1.02);
      }
    }

    .animate-spin-slow {
      animation: spin-slow 4s linear infinite;
    }

    .animate-fadeIn {
      animation: fadeIn 0.4s ease-out;
    }

    .animate-border-glow {
      animation: border-glow 2s ease-in-out infinite;
    }
  `]
})
export class RegisterModal {
  Open = input(true)
  @Output() close = new EventEmitter<void>();

  closeModal(){
    this.close.emit()
    console.log('entra a salir')
  }
}