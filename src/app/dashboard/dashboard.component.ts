import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Faq } from '../shared/models/faq';
import { DEFAULT_FAQS } from '../shared/constants/default_faqs';

@Component({
  selector: 'app-dashboard',
  imports: [
    TranslatePipe,
    RouterLink
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  faqs = DEFAULT_FAQS;

  searchQuery = '';
  openFaqId: string | null = null;

  onSearchInput(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value;
  }

  toggleFaq(id: string): void {
    this.openFaqId = this.openFaqId === id ? null : id;
  }
}
