import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { RikkleContainerComponent } from './rikkle-container.component';

describe('RikkleContainerComponent', () => {
  let component: RikkleContainerComponent;
  let fixture: ComponentFixture<RikkleContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RikkleContainerComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(RikkleContainerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
