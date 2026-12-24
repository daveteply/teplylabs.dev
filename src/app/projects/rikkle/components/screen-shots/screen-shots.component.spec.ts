import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScreenShotsComponent } from './screen-shots.component';

describe('ScreenShotsComponent', () => {
  let component: ScreenShotsComponent;
  let fixture: ComponentFixture<ScreenShotsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScreenShotsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ScreenShotsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
