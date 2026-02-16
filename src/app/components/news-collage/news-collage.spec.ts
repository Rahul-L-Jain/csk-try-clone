import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewsCollage } from './news-collage';

describe('NewsCollage', () => {
  let component: NewsCollage;
  let fixture: ComponentFixture<NewsCollage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewsCollage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewsCollage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
