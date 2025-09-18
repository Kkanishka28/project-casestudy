import { Routes } from '@angular/router';
import { HomeComponent } from './Components/home/home.component';
import { CaseStudyPageComponent } from './Components/case-study-page/case-study-page.component';
import { FullScreenPresentationComponent } from './Components/full-screen-presentation/full-screen-presentation.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'case-study', component: CaseStudyPageComponent },
  { path: 'presentation', component: FullScreenPresentationComponent },
];
