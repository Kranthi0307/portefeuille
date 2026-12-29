import { Component, DestroyRef, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { SUPPORTED_LANGUAGES } from '../../constants/supported_languages';
import { CommonModule } from '@angular/common';

type Theme = 'light' | 'dark' | 'system';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    TranslatePipe
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  theme: Theme = 'system';
  supported_languages = SUPPORTED_LANGUAGES;
  selected_language: string;
  private readonly destroyRef = inject(DestroyRef);
  private readonly system_theme = window.matchMedia('(prefers-color-scheme: dark)');
  private readonly translate_service = inject(TranslateService);

  protected git_hub_url = 'https://github.com/Kranthi0307/portefeuille';

  constructor() {
    const saved_language = localStorage.getItem('language');
    const supported_saved_language = SUPPORTED_LANGUAGES.find(
      language => language.code === saved_language
    )?.code;

    if (supported_saved_language) {
      this.selected_language = supported_saved_language;
      this.translate_service.use(supported_saved_language).subscribe();
    } else {
      this.selected_language = this.translate_service.currentLang() || 'en';
    }

    const saved_theme = localStorage.getItem('theme');
    this.theme = saved_theme === 'light' || saved_theme === 'dark' || saved_theme === 'system'
      ? saved_theme
      : 'system';

    this.applyTheme();
    this.system_theme.addEventListener('change', this.handleSystemThemeChange);
    this.destroyRef.onDestroy(() => {
      this.system_theme.removeEventListener('change', this.handleSystemThemeChange);
    });
  }

  setTheme(theme: Theme): void {
    this.theme = theme;
    localStorage.setItem('theme', theme);
    this.applyTheme();
  }

  setLanguage(language_code: string): void {
    this.selected_language = language_code;
    localStorage.setItem('language', language_code);
    this.translate_service.use(language_code).subscribe();
  }

  private readonly handleSystemThemeChange = (): void => {
    if (this.theme === 'system') {
      this.applyTheme();
    }
  };

  private applyTheme(): void {
    const resolvedTheme = this.theme === 'system'
      ? (this.system_theme.matches ? 'dark' : 'light')
      : this.theme;

    document.documentElement.dataset['theme'] = resolvedTheme;
  }
}
