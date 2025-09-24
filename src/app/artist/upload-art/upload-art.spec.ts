import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadArt } from './upload-art';

describe('UploadArt', () => {
  let component: UploadArt;
  let fixture: ComponentFixture<UploadArt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UploadArt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UploadArt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
