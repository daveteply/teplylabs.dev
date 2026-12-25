import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WinkdropStoryComponent } from './winkdrop-story.component';

describe('WinkdropStoryComponent', () => {
  let component: WinkdropStoryComponent;
  let fixture: ComponentFixture<WinkdropStoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WinkdropStoryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WinkdropStoryComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
