import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProduitNavBarComponent } from './produit-nav-bar.component';

describe('ProduitNavBarComponent', () => {
  let component: ProduitNavBarComponent;
  let fixture: ComponentFixture<ProduitNavBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProduitNavBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProduitNavBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
