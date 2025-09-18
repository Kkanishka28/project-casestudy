import { Component, Input } from '@angular/core';
import { HeaderData } from '../../interface/headerCompData';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() headerData! : HeaderData;
  backgroundImageUrl = "url('')";

  constructor(){}

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.backgroundImageUrl = `url(${this.headerData.bgImage ? this.headerData.bgImage : 'assets/images/card-image.png'})`
  }
}
