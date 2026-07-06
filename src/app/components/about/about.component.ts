import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LucideSparkles } from '@lucide/angular';
import { aboutStory, education } from '../../core/data/portfolio-data';
import { RevealOnScrollDirective } from '../../core/directives/reveal-on-scroll.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, LucideSparkles, RevealOnScrollDirective, SectionHeadingComponent],
  templateUrl: './about.component.html',
})
export class AboutComponent {
  readonly story = aboutStory;
  readonly education = education;
}
