import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RealisationsPage } from './realisations-page';

describe('RealisationsPage', () => {
  let component: RealisationsPage;
  let fixture: ComponentFixture<RealisationsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RealisationsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RealisationsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
