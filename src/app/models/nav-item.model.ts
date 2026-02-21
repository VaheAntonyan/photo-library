import { RouterLinkActive } from '@angular/router';

export interface NavItem {
  path: string;
  label: string;
  ariaLabel: string;
  routerLinkActiveOptions: RouterLinkActive['routerLinkActiveOptions'];
}
