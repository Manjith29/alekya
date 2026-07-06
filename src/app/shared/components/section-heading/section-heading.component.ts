import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  template: `
    <div class="mb-12 flex flex-col items-center text-center md:mb-16">
      <span class="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-lavender-600 dark:text-lavender-300">
        {{ eyebrow }}
      </span>
      <h2 class="font-display text-3xl font-bold tracking-tight text-[rgb(var(--text))] sm:text-4xl">
        {{ title }}
      </h2>
      @if (subtitle) {
        <p class="mt-4 max-w-2xl text-base text-[rgb(var(--text-muted))]">{{ subtitle }}</p>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() subtitle?: string;
}
