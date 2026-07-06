import { Component } from '@angular/core';
import { personalInfo } from '../../core/data/portfolio-data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly personalInfo = personalInfo;
  readonly year = new Date().getFullYear();
}
