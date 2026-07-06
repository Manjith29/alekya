import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { LucideMail, LucidePhone, LucideMapPin, LucideDownload, LucideCopy, LucideCheck } from '@lucide/angular';
import { personalInfo } from '../../core/data/portfolio-data';
import { RevealOnScrollDirective } from '../../core/directives/reveal-on-scroll.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    LucideMail,
    LucidePhone,
    LucideMapPin,
    LucideDownload,
    LucideCopy,
    LucideCheck,
    RevealOnScrollDirective,
    SectionHeadingComponent,
  ],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  readonly personalInfo = personalInfo;
  readonly copied = signal(false);

  async copyEmail(): Promise<void> {
    await navigator.clipboard.writeText(personalInfo.email);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }

  downloadVCard(): void {
    const [firstName, ...rest] = personalInfo.name.split(' ');
    const lastName = rest.join(' ');
    const vCard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${personalInfo.name}`,
      `N:${lastName};${firstName};;;`,
      `TITLE:${personalInfo.role}`,
      `EMAIL;TYPE=INTERNET:${personalInfo.email}`,
      `TEL;TYPE=CELL:${personalInfo.phone}`,
      `ADR;TYPE=WORK:;;;${personalInfo.location};;;`,
      `URL:${personalInfo.linkedin}`,
      'END:VCARD',
    ].join('\r\n');

    const blob = new Blob([vCard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'alekya-kurapati.vcf';
    link.click();
    URL.revokeObjectURL(url);
  }
}
