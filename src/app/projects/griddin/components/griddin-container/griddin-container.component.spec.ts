import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { GriddinContainerComponent } from './griddin-container.component';

describe('GriddinContainerComponent', () => {
  let component: GriddinContainerComponent;
  let fixture: ComponentFixture<GriddinContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GriddinContainerComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(GriddinContainerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
