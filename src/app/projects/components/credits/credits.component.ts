import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Credit, Credits } from '../../credits';

@Component({
  selector: 'tep-credits',
  templateUrl: './credits.component.html',
  styleUrl: './credits.component.scss',
})
export class CreditsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  creditsData: Credit[] = [];

  ngOnInit(): void {
    const title = this.route.snapshot.data['title'];

    this.creditsData = Credits.filter((c) => c.usedBy?.some((u) => u === title)).sort(
      (a, b) => a.order - b.order,
    );
  }
}
