import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LucideBriefcase, LucideRocket } from '@lucide/angular';
import { experiences } from '../../core/data/portfolio-data';
import { RevealOnScrollDirective } from '../../core/directives/reveal-on-scroll.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { BadgeComponent } from '../../shared/components/badge/badge.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, LucideBriefcase, LucideRocket, RevealOnScrollDirective, SectionHeadingComponent, BadgeComponent],
  templateUrl: './experience.component.html',
})
export class ExperienceComponent {
  readonly experiences = experiences;
}
