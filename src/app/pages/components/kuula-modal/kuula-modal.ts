import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-kuula-modal',
  standalone: true,
  templateUrl: './kuula-modal.html'
})
export class KuulaModal {
  @Input() url: string | null = null;
  @Output() close = new EventEmitter<void>();

  safeUrl: SafeResourceUrl | null = null;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnChanges() {
    this.safeUrl = this.url
      ? this.sanitizer.bypassSecurityTrustResourceUrl(this.url)
      : null;
  }
}
