import { Component, Input } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatChipListboxChange, MatChipsModule } from '@angular/material/chips';  
import { CardComponent } from '../card/card.component';
import { HeaderComponent } from '../header/header.component';
import { HeaderData } from '../../interface/headerCompData';
import { PillsButtonandCardsContainerComponent } from "../pills-buttonand-cards-container/pills-buttonand-cards-container.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatButtonToggleModule, MatChipsModule, CardComponent, HeaderComponent, PillsButtonandCardsContainerComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  @Input() dataForHomeHeader! : HeaderData;
  descriptionForHeader = 'Lorem ipsum dolor sit amet consectetur. Eget cras ullamcorper purus nunc commodopraesent laoreet. Iaculis elementum sed varius morbi. Pellentesque iaculis arcu neque urnapellentesque'
 
  constructor(){
    this.dataForHomeHeader = {
      heading : 'Our Case Studies',
      bgImage : '/assets/images/background.png',
      desc : this.descriptionForHeader
    }
  }
  
}
