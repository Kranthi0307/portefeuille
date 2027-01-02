import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { WarningComponent } from '../shared/components/warning/warning.component';
import { ErrorComponent } from '../shared/components/error/error.component';

@Component({
  selector: 'app-projects',
  imports: [
    TranslatePipe,
    WarningComponent,
    ErrorComponent
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  is_warning = false;
  is_service_unavailable = false;

  constructor() {
    this.is_warning = true;
    setTimeout(() => {
      this.is_warning = false;
      this.is_service_unavailable = true;
    }, 5000);
  }
}
