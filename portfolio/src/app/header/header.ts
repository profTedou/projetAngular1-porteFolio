import { Component } from '@angular/core';
import {Router, ActivatedRoute, RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive

  ],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  constructor(private router: Router) {
  }

  ngOnInit() {}

  driveToHome() {
    this.router.navigateByUrl('');
  }

  driveToContact() {
    this.router.navigateByUrl('contact');
  }

  driveToAbout() {
    this.router.navigateByUrl('about');
  }

  driveToRealisations() {
    this.router.navigateByUrl('realisations');
  }

  driveToDiplomes() {
    this.router.navigateByUrl('diplomes');
  }

  driveToReferences() {
    this.router.navigateByUrl('references');
  }

  driveToTemoignages() {
    this.router.navigateByUrl('temoignages');
  }
}
