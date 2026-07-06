import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { ScrollSpyService } from './core/services/scroll-spy.service';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    SkillsComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
})
export class AppComponent implements AfterViewInit, OnDestroy {
  // ThemeService is injected here purely to force early instantiation, so the
  // stored/system theme preference is applied before first paint.
  constructor(
    private scrollSpy: ScrollSpyService,
    private theme: ThemeService,
  ) {}

  ngAfterViewInit(): void {
    this.scrollSpy.observe();
  }

  ngOnDestroy(): void {
    this.scrollSpy.disconnect();
  }
}
