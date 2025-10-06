import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemoignagesPage } from './temoignages-page';

describe('TemoignagesPage', () => {
  let component: TemoignagesPage;
  let fixture: ComponentFixture<TemoignagesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemoignagesPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemoignagesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
