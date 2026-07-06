import { Component } from '@angular/core';
import { LucideArrowDown } from '@lucide/angular';
import { personalInfo } from '../../core/data/portfolio-data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [LucideArrowDown],
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  readonly personalInfo = personalInfo;

  scrollToAbout(event: Event): void {
    event.preventDefault();
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
