import { Component } from '@angular/core';
import { Heading } from "../heading/heading";

@Component({
  selector: 'app-portfolio',
  imports: [Heading],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})

export class Portfolio {
  model: boolean = false;
  src: string = '';

  showModel(e: MouseEvent): void {
    const card: any = e.target;
    this.model = true;
    this.src = card.nextElementSibling.src
  }

  closeModel(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    if (target.tagName !== 'IMG') {
      this.model = false;
    }
  }
}
