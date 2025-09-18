import { Component } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-full-screen-presentation',
  standalone: true,
  imports: [],
  templateUrl: './full-screen-presentation.component.html',
  styleUrl: './full-screen-presentation.component.scss'
})
export class FullScreenPresentationComponent {

  constructor(private location : Location){}
  switchSmalllScreen(){
    this.location.back()
  }
}
