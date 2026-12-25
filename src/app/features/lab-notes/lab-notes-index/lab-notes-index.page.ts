import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LAB_NOTE_CATEGORIES, LAB_NOTES, LabNoteCategory } from '../../../core/data/lab-notes.data';

export type CategoryFilter = 'All' | LabNoteCategory;

@Component({
  selector: 'tep-lab-notes-index-page',
  imports: [RouterLink],
  templateUrl: './lab-notes-index.page.html',
  styleUrl: './lab-notes-index.page.scss',
})
export class LabNotesIndexPage {
  protected readonly categories: readonly CategoryFilter[] = ['All', ...LAB_NOTE_CATEGORIES];
  protected readonly selectedCategory = signal<CategoryFilter>('All');

  protected readonly filteredNotes = computed(() => {
    const selected = this.selectedCategory();
    if (selected === 'All') {
      return LAB_NOTES;
    }
    return LAB_NOTES.filter((note) => note.category === selected);
  });

  protected readonly resultSummary = computed(() => {
    const count = this.filteredNotes().length;
    const category = this.selectedCategory();
    const entryWord = count === 1 ? 'entry' : 'entries';
    return category === 'All'
      ? `Showing ${count} ${entryWord}`
      : `Showing ${count} ${entryWord} in ${category}`;
  });

  protected selectCategory(category: CategoryFilter): void {
    this.selectedCategory.set(category);
  }
}
