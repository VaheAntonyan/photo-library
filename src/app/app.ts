import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ShellComponent } from './components/shell/shell.component';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ShellComponent],
  templateUrl: './app.html',
})
export class App {}
