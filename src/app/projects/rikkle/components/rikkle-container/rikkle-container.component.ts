import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'tep-rikkle-container',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './rikkle-container.component.html',
  styleUrl: './rikkle-container.component.scss',
})
export class RikkleContainerComponent {}
