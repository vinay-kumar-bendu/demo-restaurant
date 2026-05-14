import { DOCUMENT } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly doc = inject(DOCUMENT);

  /**
   * Served from `public/mutton-biryani-hero.png` (site root), not under `/assets/…`, so it works
   * with `ng serve` and with static hosts that serve the `browser/` folder as the doc root.
   */
  readonly heroImageUrl = new URL('mutton-biryani-hero.png', this.doc.baseURI).href;
}
