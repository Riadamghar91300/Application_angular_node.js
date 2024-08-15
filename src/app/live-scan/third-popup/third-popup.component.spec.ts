import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThirdPopupComponent } from './third-popup.component';

describe('ThirdPopupComponent', () => {
  let component: ThirdPopupComponent;
  let fixture: ComponentFixture<ThirdPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThirdPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThirdPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
