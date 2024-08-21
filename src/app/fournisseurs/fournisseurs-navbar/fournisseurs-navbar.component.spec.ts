import { ComponentFixture, TestBed } from '@angular/core/testing';

import {FournisseursNavBarComponent} from './fournisseurs-navbar.component';

describe('FournisseursNavbarComponent', () => {
  let component: FournisseursNavBarComponent;
  let fixture: ComponentFixture<FournisseursNavBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FournisseursNavBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FournisseursNavBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
