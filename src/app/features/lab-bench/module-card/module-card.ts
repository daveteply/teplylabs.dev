import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectModule } from '../../../core/data/projects.data';

@Component({
  selector: 'tep-module-card',
  imports: [RouterLink],
  templateUrl: './module-card.html',
  styleUrl: './module-card.scss',
  host: {
    class: 'module-card-host',
  },
})
export class ModuleCard {
  readonly module = input.required<ProjectModule>();
}
