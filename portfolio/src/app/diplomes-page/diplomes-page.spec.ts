import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiplomesPage } from './diplomes-page';

describe('DiplomesPage', () => {
  let component: DiplomesPage;
  let fixture: ComponentFixture<DiplomesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiplomesPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiplomesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
