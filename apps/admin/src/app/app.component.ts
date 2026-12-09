import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main class="page">
      @if (!auth.user()) {
        <section class="login-shell">
          <div class="brand"><span class="brand-mark">1M</span><span>ONE MINUTE <small>COMMERCE ADMIN</small></span></div>
          <div class="login-card">
            <p class="eyebrow">WELCOME BACK</p>
            <h1>Sign in to your workspace</h1>
            <p class="muted">Enter your administrator credentials to continue.</p>
            <form (ngSubmit)="login()" #loginForm="ngForm">
              <label for="email">Email address</label>
              <input id="email" name="email" type="email" [(ngModel)]="email" required email placeholder="admin@example.com">
              <label for="password">Password</label>
              <input id="password" name="password" type="password" [(ngModel)]="password" required minlength="8" placeholder="Enter your password">
              @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
              <button type="submit" [disabled]="loginForm.invalid || loading()">{{ loading() ? 'Signing in…' : 'Sign in' }}</button>
            </form>
            <p class="footnote">Secure administrator access</p>
          </div>
          <p class="copyright">© 2026 One Minute Commerce</p>
        </section>
      } @else {
        <section class="dashboard">
          <aside class="sidebar">
            <div class="brand"><span class="brand-mark">1M</span><span>ONE MINUTE<small>ADMIN PANEL</small></span></div>
            <div class="nav-label">WORKSPACE</div>
            <a class="nav-item active">▦ <span>Dashboard</span></a>
            <div class="sidebar-bottom">
              <div class="avatar">{{ auth.user()?.name?.charAt(0) || 'A' }}</div>
              <div class="profile"><strong>{{ auth.user()?.name }}</strong><small>{{ auth.user()?.email }}</small></div>
              <button class="logout" type="button" (click)="logout()">↗</button>
            </div>
          </aside>
          <div class="main-area">
            <header class="topbar"><span>Workspace / Dashboard</span><span class="status"><i></i> System online</span></header>
            <div class="content">
              <p class="eyebrow">OVERVIEW</p>
              <h1>Welcome back, {{ auth.user()?.name }}.</h1>
              <p class="muted">Your admin workspace is ready. We'll shape this dashboard around your requirements next.</p>
              <div class="placeholder-grid">
                <article class="placeholder-card"><span class="card-icon">↗</span><strong>Dashboard setup</strong><p>Your key metrics and activity will appear here.</p></article>
                <article class="placeholder-card"><span class="card-icon">⌘</span><strong>Modules coming next</strong><p>We'll add shops, users, orders and reports as you define them.</p></article>
                <article class="placeholder-card"><span class="card-icon">✓</span><strong>You're signed in</strong><p>Authentication is connected to the API.</p></article>
              </div>
            </div>
          </div>
        </section>
      }
    </main>
  `
})
export class AppComponent {
  email = '';
  password = '';
  readonly loading = signal(false);
  readonly error = signal('');
  constructor(public readonly auth: AuthService) {}

  login(): void {
    this.loading.set(true);
    this.error.set('');
    this.auth.login(this.email, this.password).subscribe({
      next: () => this.loading.set(false),
      error: () => {
        this.error.set('Unable to sign in. Check your details and try again.');
        this.loading.set(false);
      }
    });
  }

  logout(): void { this.auth.logout(); this.password = ''; }
}