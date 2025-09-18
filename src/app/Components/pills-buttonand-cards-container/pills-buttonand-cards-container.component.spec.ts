import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PillsButtonandCardsContainerComponent } from './pills-buttonand-cards-container.component';

describe('PillsButtonandCardsContainerComponent', () => {
  let component: PillsButtonandCardsContainerComponent;
  let fixture: ComponentFixture<PillsButtonandCardsContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PillsButtonandCardsContainerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PillsButtonandCardsContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
