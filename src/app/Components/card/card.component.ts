import { Component } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import { Router } from '@angular/router';
import { HeaderImageService } from '../../../services/headerIageService';


@Component({
  selector: 'app-card',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {

  constructor(private router : Router,
    private headerImageServ : HeaderImageService
  ){}

  openCaseStudy(){
    this.headerImageServ.setImagePath('assets/images/card-image.png');
    this.router.navigate(['case-study']);
  }
}
