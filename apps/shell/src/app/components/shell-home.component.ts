import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'mp-shell-home',
  imports: [],
  templateUrl: './shell-home.component.html',
  styleUrl: './shell-home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ShellHomeComponent {}
