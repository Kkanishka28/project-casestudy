import { Injectable } from "@angular/core";

@Injectable({providedIn : 'root'})
export class HeaderImageService {
    imagePath! : string

    setImagePath(imagePath : string){
        this.imagePath = imagePath;
    }

    getImagePath(){
        return this.imagePath;
    }
}