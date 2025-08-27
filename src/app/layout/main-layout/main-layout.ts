import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Title } from '@angular/platform-browser';
import { filter, map } from 'rxjs';
import { SharedModule } from '../../shared/shared-module';


@Component({
  selector: 'app-main-layout',
  imports: [
    CommonModule,
    RouterModule,
    Header,
    Footer,
    SharedModule
  ],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css'
})
export class MainLayout {
  private router = inject(Router);
  private titleService = inject(Title);
  private route = inject(ActivatedRoute);

  constructor() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => {
        let child = this.route.firstChild;
        while (child?.firstChild) {
          child = child.firstChild;
        }
        return child?.snapshot.data['title'] || 'ChickTawk';
      })
    ).subscribe(pageTitle => {
      this.titleService.setTitle(`${pageTitle} - ChickTawk®`);
    });
  }
}

