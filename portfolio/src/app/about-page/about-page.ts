import {Component, OnInit} from '@angular/core';
import {SkillService} from '../services/skillService';
import {Experience} from '../services/experience';
import {Interest} from '../services/interest';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-about-page',
  imports: [],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss'
})
export class AboutPage implements OnInit {
  skills!: string[];
  experiences!: Experience[];
  interests!: Interest[];
  safeInterests!: { title: string; description: string; icon: SafeHtml }[];

  constructor(private sanitizer: DomSanitizer, private skillService: SkillService) {
  }

  ngOnInit() {
    this.skills = this.skillService.getSkills();
    this.experiences = this.skillService.getExperiences();
    this.interests = this.skillService.getInterests();

    this.safeInterests = this.interests.map((item) => ({
      ...item,
      icon: this.sanitizer.bypassSecurityTrustHtml(item.icon) // item.icon est bien une string ici ✅
    }));
  }

}
