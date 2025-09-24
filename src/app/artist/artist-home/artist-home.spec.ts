import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtistHome } from './artist-home';

describe('ArtistHome', () => {
  let component: ArtistHome;
  let fixture: ComponentFixture<ArtistHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtistHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArtistHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
