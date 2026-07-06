import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  LucideCode,
  LucideServer,
  LucideLayoutGrid,
  LucideDatabase,
  LucideCloud,
  LucideFlaskConical,
  LucideGitBranch,
  LucideWrench,
} from '@lucide/angular';
import { skillCategories } from '../../core/data/portfolio-data';
import { RevealOnScrollDirective } from '../../core/directives/reveal-on-scroll.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { BadgeComponent } from '../../shared/components/badge/badge.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [
    CommonModule,
    LucideCode,
    LucideServer,
    LucideLayoutGrid,
    LucideDatabase,
    LucideCloud,
    LucideFlaskConical,
    LucideGitBranch,
    LucideWrench,
    RevealOnScrollDirective,
    SectionHeadingComponent,
    BadgeComponent,
  ],
  templateUrl: './skills.component.html',
})
export class SkillsComponent {
  readonly categories = skillCategories;
}
