import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FullScreenPresentationComponent } from './full-screen-presentation.component';

describe('FullScreenPresentationComponent', () => {
  let component: FullScreenPresentationComponent;
  let fixture: ComponentFixture<FullScreenPresentationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FullScreenPresentationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FullScreenPresentationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
