import {Component, OnInit} from '@angular/core';
import {Reference} from '../services/reference';
import {SkillService} from '../services/skillService';

@Component({
  selector: 'app-references-page',
  imports: [],
  templateUrl: './references-page.html',
  styleUrl: './references-page.scss'
})
export class ReferencesPage implements OnInit {
  references!:Reference[];

  constructor(private skillService:SkillService) {
  }

  ngOnInit() {
    this.references = this.skillService.getReferences();
  }
}
