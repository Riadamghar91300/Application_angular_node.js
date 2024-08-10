import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FournisseursPageComponent } from './fournisseurs-page.component';

describe('FournisseursPageComponent', () => {
  let component: FournisseursPageComponent;
  let fixture: ComponentFixture<FournisseursPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FournisseursPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FournisseursPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
