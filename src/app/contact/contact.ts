import { Component, input } from '@angular/core';
import { Heading } from "../heading/heading";

@Component({
  selector: 'app-contact',
  imports: [Heading],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  show(e: Event): void {
    let input = e.target as HTMLInputElement;
    if(input.value.length !== 0) {
      input.previousElementSibling?.classList.add('label-hover');
    } else {
      input.previousElementSibling?.classList.remove('label-hover');
    }
  }
}
