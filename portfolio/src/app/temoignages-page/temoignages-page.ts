import {Component, OnInit} from '@angular/core';
import {Testimonial} from '../services/testimonial';
import {SkillService} from '../services/skillService';
import {NgClass, NgOptimizedImage} from '@angular/common';

@Component({
  selector: 'app-temoignages-page',
  imports: [
    NgClass,
    NgOptimizedImage
  ],
  templateUrl: './temoignages-page.html',
  styleUrl: './temoignages-page.scss'
})
export class TemoignagesPage implements OnInit {
  testimonials!:Testimonial[];
  averageRating!:number;
  totalTestimonials!:number;

  constructor(private skillService:SkillService) {
  }

  ngOnInit() {
    this.testimonials = this.skillService.getTestimonials();
    this.averageRating = this.skillService.getAverageRating();
    this.totalTestimonials = this.skillService.getTotalTestimonials();
  }

}
