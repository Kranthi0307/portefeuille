import { Component, DestroyRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

type Theme = 'light' | 'dark' | 'system';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  theme: Theme = 'system';
  private readonly destroyRef = inject(DestroyRef);
  private readonly system_theme = window.matchMedia('(prefers-color-scheme: dark)');

  protected git_hub_url = 'https://github.com/Kranthi0307/portefeuille';

  constructor() {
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
