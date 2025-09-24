import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateGallery } from './create-gallery';

describe('CreateGallery', () => {
  let component: CreateGallery;
  let fixture: ComponentFixture<CreateGallery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateGallery]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateGallery);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
