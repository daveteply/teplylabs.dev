import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RikkleStoryComponent } from './rikkle-story.component';

describe('RikkleStoryComponent', () => {
  let component: RikkleStoryComponent;
  let fixture: ComponentFixture<RikkleStoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RikkleStoryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RikkleStoryComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
