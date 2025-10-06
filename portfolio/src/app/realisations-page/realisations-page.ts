import {Component, OnInit} from '@angular/core';
import {Project} from '../services/project';
import {SkillService} from '../services/skillService';

@Component({
  selector: 'app-realisations-page',
  imports: [],
  templateUrl: './realisations-page.html',
  styleUrl: './realisations-page.scss'
})
export class RealisationsPage implements OnInit {
  projects!: Project[];

  constructor(private skillService: SkillService,) {
  }

  ngOnInit(){
    this.projects = this.skillService.getProjects();
  }
}
