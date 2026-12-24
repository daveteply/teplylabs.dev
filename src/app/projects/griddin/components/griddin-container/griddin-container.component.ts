import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'tur-griddin-container',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './griddin-container.component.html',
  styleUrl: './griddin-container.component.scss',
})
export class GriddinContainerComponent {}
