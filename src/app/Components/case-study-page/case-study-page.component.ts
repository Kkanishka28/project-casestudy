import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { HeaderData } from '../../interface/headerCompData';
import { HeaderImageService } from '../../../services/headerIageService';
import { CommonModule } from '@angular/common';
import { FullScreenPresentationComponent } from '../full-screen-presentation/full-screen-presentation.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-case-study-page',
  standalone: true,
  imports: [HeaderComponent, CommonModule, FullScreenPresentationComponent],
  templateUrl: './case-study-page.component.html',
  styleUrl: './case-study-page.component.scss'
})
export class CaseStudyPageComponent {
  headerData! : HeaderData
  descriptionForHeader = 'Lorem ipsum dolor sit amet consectetur. Eget cras ullamcorper purus nunc commodopraesent laoreet. Iaculis elementum sed varius morbi. Pellentesque iaculis arcu neque urnapellentesque'
  imagePath : string = ''

  constructor(private headerImageServ : HeaderImageService, private router : Router){}


  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.imagePath = this.headerImageServ.getImagePath();
    
    this.headerData = {
      bgImage : this.imagePath,
      desc : this.descriptionForHeader,
      heading : 'Real Estate with Blockchain'
    }
  }

  isFullScreen = false;

  toggleFullScreen() {
    this.router.navigate(['presentation']);
  }
}
