import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyArts } from './my-arts';

describe('MyArts', () => {
  let component: MyArts;
  let fixture: ComponentFixture<MyArts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyArts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyArts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
