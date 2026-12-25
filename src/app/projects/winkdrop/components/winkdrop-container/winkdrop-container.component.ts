import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'tep-winkdrop-container',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './winkdrop-container.component.html',
  styleUrl: './winkdrop-container.component.scss',
})
export class WinkdropContainerComponent {}
