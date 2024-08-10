import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiveScanComponent } from './live-scan.component';

describe('LiveScanComponent', () => {
  let component: LiveScanComponent;
  let fixture: ComponentFixture<LiveScanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveScanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiveScanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
