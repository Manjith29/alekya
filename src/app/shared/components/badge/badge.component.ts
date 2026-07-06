import { Component } from '@angular/core';

@Component({
  selector: 'app-badge',
  standalone: true,
  template: `
    <span
      class="inline-flex items-center rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--bg-soft))] px-3.5 py-1.5 text-sm font-medium text-[rgb(var(--text))] transition-all duration-300 hover:-translate-y-0.5 hover:border-lavender-400 hover:text-lavender-600 dark:hover:text-lavender-300"
    >
      <ng-content></ng-content>
    </span>
  `,
})
export class BadgeComponent {}
