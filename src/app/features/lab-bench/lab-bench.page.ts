import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LAB_NOTES } from '../../core/data/lab-notes.data';
import { PROJECT_MODULES } from '../../core/data/projects.data';
import { ModuleCard } from './module-card/module-card';

@Component({
  selector: 'tep-lab-bench-page',
  imports: [RouterLink, ModuleCard],
  templateUrl: './lab-bench.page.html',
  styleUrl: './lab-bench.page.scss',
})
export class LabBenchPage {
  protected readonly modules = PROJECT_MODULES;
  protected readonly recentNotes = LAB_NOTES.slice(0, 3);
}
