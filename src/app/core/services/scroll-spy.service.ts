import { Injectable, signal } from '@angular/core';
import { navLinks } from '../data/portfolio-data';

@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  readonly activeSection = signal<string>('home');
  private observer?: IntersectionObserver;

  observe(): void {
    const sections = navLinks
      .map((link) => document.getElementById(link.href))
      .filter((el): el is HTMLElement => !!el);

    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          this.activeSection.set(visible[0].target.id);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => this.observer!.observe(section));
  }

  disconnect(): void {
    this.observer?.disconnect();
  }
}
