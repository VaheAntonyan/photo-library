import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { MatToolbarModule } from '@angular/material/toolbar';
import type { NavItem } from '../../models/nav-item.model';

@Component({
  selector: 'app-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, MatTabsModule, MatToolbarModule],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  navItems: NavItem[] = [
    {
      path: '/',
      label: 'Photos',
      ariaLabel: 'View photo stream',
      routerLinkActiveOptions: {
        exact: true,
      },
    },
    {
      path: '/favorites',
      label: 'Favorites',
      ariaLabel: 'View favorites',
      routerLinkActiveOptions: {
        exact: false,
      },
    },
  ];
}
