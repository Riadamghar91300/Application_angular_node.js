import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiveScanPageComponent } from './live-scan-page.component';

describe('LiveScanPageComponent', () => {
  let component: LiveScanPageComponent;
  let fixture: ComponentFixture<LiveScanPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveScanPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiveScanPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
