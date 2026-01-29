import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import * as AuthSelectors from '../../../core/store/auth/auth.selectors';
import * as AuthPageActions from '../../../core/store/auth/auth-page.actions';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  standalone: true,
  imports: [RouterOutlet]
})
export class LayoutComponent {
  private store = inject(Store);
  private router = inject(Router);

  isAuthenticated = this.store.selectSignal(AuthSelectors.getIsAuthenticated);
  userName = this.store.selectSignal(AuthSelectors.getUserName);

  onLogin(): void {
    this.router.navigate(['/login']);
  }

  onLogout(): void {
    this.store.dispatch(AuthPageActions.logout());
  }
}
