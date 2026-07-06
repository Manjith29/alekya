import { CommonModule } from '@angular/common';
import { Component, HostListener, signal } from '@angular/core';
import { LucideMenu, LucideX, LucideSun, LucideMoon, LucideLaptop } from '@lucide/angular';
import { navLinks, personalInfo } from '../../core/data/portfolio-data';
import { ThemeService } from '../../core/services/theme.service';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, LucideMenu, LucideX, LucideSun, LucideMoon, LucideLaptop],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  readonly navLinks = navLinks;
  readonly personalInfo = personalInfo;
  readonly scrolled = signal(false);
  readonly mobileOpen = signal(false);
  // Navbar stays hidden over the full-height hero and only appears once the
  // user scrolls into the About section ("page 2"), per design direction.
  readonly pastHero = signal(false);

  constructor(
    readonly theme: ThemeService,
    readonly scrollSpy: ScrollSpyService,
  ) {}

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scrolled.set(window.scrollY > 12);
    const heroHeight = document.getElementById('home')?.offsetHeight ?? window.innerHeight;
    this.pastHero.set(window.scrollY > heroHeight - 120);
  }

  toggleMobile(): void {
    this.mobileOpen.update((open) => !open);
  }

  closeMobile(): void {
    this.mobileOpen.set(false);
  }

  scrollTo(sectionId: string, event: Event): void {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.closeMobile();
  }
}
