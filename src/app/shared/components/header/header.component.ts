import { Component, OnDestroy, OnInit } from '@angular/core';
import { Language, TranslatePipe, TranslateService } from '@ngx-translate/core';
import { SUPPORTED_LANGUAGES } from '../../constants/supported-languages';
import { ApplicationLanguage } from '../../models/application-language';

type ThemeMode = 'light' | 'dark' | 'system';

@Component({
  selector: 'app-header',
  imports: [
    TranslatePipe
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit, OnDestroy {

  protected theme: ThemeMode = 'system';
  protected languages: readonly ApplicationLanguage[] = SUPPORTED_LANGUAGES;
  // Default set to English
  protected current_language = 'en';

  private readonly system_theme = window.matchMedia('(prefers-color-scheme: dark)');
  private readonly system_theme_listener = (event: MediaQueryListEvent) => {
    if (this.theme === 'system') {
      this.applyTheme(event.matches ? 'dark' : 'light');
    }
  };

  constructor(private translate_service: TranslateService) {
    const saved_language = localStorage.getItem('language');

    if (saved_language === 'en' || saved_language === 'fr' || saved_language === 'es') {
      this.current_language = saved_language;
    }

    //this.setLanguage(this.current_language);
  }

  ngOnInit(): void {
    const saved_theme = localStorage.getItem('theme') as ThemeMode | null;
    if (saved_theme && ['light', 'dark', 'system'].includes(saved_theme)) {
      this.theme = saved_theme;
    }
    this.applyTheme(this.resolved_theme);
    this.system_theme.addEventListener('change', this.system_theme_listener);
  }

  ngOnDestroy(): void {
    this.system_theme.removeEventListener('change', this.system_theme_listener);
  }

  setTheme(theme: ThemeMode): void {
    this.theme = theme;
    localStorage.setItem('theme', theme);
    this.applyTheme(this.resolved_theme);
  }

  /*protected setLanguage(language: AppLanguage): void {
    this.current_language = language;
    this.translate_service.use(language);
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }*

  /*protected onLanguageChange(event: Event): void {
    const language = (event.target as HTMLSelectElement).value as AppLanguage;
    this.setLanguage(language);
  }*/

  get resolved_theme(): 'light' | 'dark' {
    if (this.theme === 'system') {
      return this.system_theme.matches ? 'dark' : 'light';
    }
    return this.theme;
  }

  private applyTheme(theme: 'light' | 'dark'): void {
    document.documentElement.dataset['theme'] = theme;
  }
}
