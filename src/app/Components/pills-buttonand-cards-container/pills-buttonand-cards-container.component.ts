import { Component } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatChipListboxChange, MatChipsModule } from '@angular/material/chips';
import { CardComponent } from "../card/card.component";

@Component({
  selector: 'app-pills-buttonand-cards-container',
  standalone: true,
  imports: [MatButtonToggleModule, MatChipsModule, CardComponent],
  templateUrl: './pills-buttonand-cards-container.component.html',
  styleUrl: './pills-buttonand-cards-container.component.scss'
})
export class PillsButtonandCardsContainerComponent {
  scrollLeft() {
    const chipWrapper = document.querySelector('.chip-wrapper') as HTMLElement;
    chipWrapper.scrollBy({
      left: -180, // Adjust this value for the scroll amount
      behavior: 'smooth'  
    });
  }
  
  scrollRight() {
    const chipWrapper = document.querySelector('.chip-wrapper') as HTMLElement;
    chipWrapper.scrollBy({
      left: 180,  // Adjust this value for the scroll amount
      behavior: 'smooth'
    });
  }

  selected(event : MatChipListboxChange){
    console.log(event)
  }
}
