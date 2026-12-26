import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getLabNoteBySlug } from '../../../core/data/lab-notes.data';
import { getProjectsForNoteSlug } from '../../../core/data/projects.data';

@Component({
  selector: 'tep-lab-note-detail-page',
  imports: [RouterLink],
  templateUrl: './lab-note-detail.page.html',
  styleUrl: './lab-note-detail.page.scss',
})
export class LabNoteDetailPage {
  readonly slug = input.required<string>();
  protected readonly note = computed(() => getLabNoteBySlug(this.slug()));
  protected readonly relatedProjects = computed(() => getProjectsForNoteSlug(this.slug()));
}
