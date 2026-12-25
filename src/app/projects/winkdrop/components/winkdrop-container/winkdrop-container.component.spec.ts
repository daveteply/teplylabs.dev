import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { WinkdropContainerComponent } from './winkdrop-container.component';

describe('WinkdropContainerComponent', () => {
  let component: WinkdropContainerComponent;
  let fixture: ComponentFixture<WinkdropContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WinkdropContainerComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(WinkdropContainerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
