import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getLabNoteBySlug, LabNote } from '../../../core/data/lab-notes.data';
import { getProjectBySlug } from '../../../core/data/projects.data';

@Component({
  selector: 'tep-project-detail-page',
  imports: [RouterLink, NgOptimizedImage],
  templateUrl: './project-detail.page.html',
  styleUrl: './project-detail.page.scss',
})
export class ProjectDetailPage {
  readonly slug = input.required<string>();
  protected readonly project = computed(() => getProjectBySlug(this.slug()));
  protected readonly relatedNotes = computed<readonly LabNote[]>(() => {
    const item = this.project();
    if (!item) {
      return [];
    }
    return item.relatedNoteSlugs
      .map((noteSlug) => getLabNoteBySlug(noteSlug))
      .filter((note): note is LabNote => note !== undefined);
  });
}
