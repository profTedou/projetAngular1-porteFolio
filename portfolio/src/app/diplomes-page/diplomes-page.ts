import {Component, OnInit} from '@angular/core';
import {Certification} from '../services/certification';
import {Diplome} from '../services/diplome';
import {SkillService} from '../services/skillService';

@Component({
  selector: 'app-diplomes-page',
  imports: [],
  templateUrl: './diplomes-page.html',
  styleUrl: './diplomes-page.scss'
})
export class DiplomesPage implements OnInit {
  certifications!: Certification[];
  diplomes!: Diplome[];

  constructor(private skillService: SkillService) {
  }

  ngOnInit() {
    this.certifications = this.skillService.getCertifications();
    this.diplomes = this.skillService.getDiplomes();
  }
}
