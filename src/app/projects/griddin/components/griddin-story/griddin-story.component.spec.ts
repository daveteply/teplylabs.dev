import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GriddinStoryComponent } from './griddin-story.component';

describe('GriddinStoryComponent', () => {
  let component: GriddinStoryComponent;
  let fixture: ComponentFixture<GriddinStoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GriddinStoryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GriddinStoryComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
