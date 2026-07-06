import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-container [ngSwitch]="true">
      <a
        *ngSwitchCase="!!href"
        [href]="href"
        [attr.download]="download ? '' : null"
        [attr.target]="external ? '_blank' : null"
        [attr.rel]="external ? 'noopener noreferrer' : null"
        [class]="classes"
      >
        <ng-content></ng-content>
      </a>
      <button *ngSwitchDefault [type]="type" [class]="classes">
        <ng-content></ng-content>
      </button>
    </ng-container>
  `,
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() href?: string;
  @Input() download = false;
  @Input() external = false;
  @Input() type: 'button' | 'submit' = 'button';

  private readonly base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-offset-4 disabled:opacity-50 disabled:pointer-events-none';

  private readonly variants: Record<ButtonVariant, string> = {
    primary:
      'bg-lavender-600 text-white shadow-lg shadow-lavender-600/25 hover:bg-lavender-700 hover:shadow-xl hover:shadow-lavender-600/30 hover:-translate-y-0.5',
    secondary:
      'border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-[rgb(var(--text))] hover:border-lavender-400 hover:-translate-y-0.5',
    ghost: 'text-[rgb(var(--text))] hover:bg-[rgb(var(--bg-soft))]',
  };

  get classes(): string {
    return `${this.base} ${this.variants[this.variant]}`;
  }
}
