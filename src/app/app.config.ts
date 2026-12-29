import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { routes } from './app.routes';
import { SUPPORTED_LANGUAGES } from './shared/constants/supported_languages';

function getInitialLanguage(): string {
  const saved_language = typeof localStorage === 'undefined'
    ? null
    : localStorage.getItem('language');
  const supported_saved_language = SUPPORTED_LANGUAGES.find(
    language => language.code === saved_language
  )?.code;

  if (supported_saved_language) {
    return supported_saved_language;
  }

  const browser_languages = typeof navigator === 'undefined'
    ? []
    : [...navigator.languages, navigator.language];

  return browser_languages
    .map(language => language.split('-')[0].toLowerCase())
    .find(code => SUPPORTED_LANGUAGES.some(language => language.code === code))
    ?? 'en';
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAnimations(),
    provideRouter(routes),
    provideHttpClient(),
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: './assets/i18n/',
        suffix: '.json'
      }),
      lang: getInitialLanguage(),
      fallbackLang: 'en'
    })
  ]
};
