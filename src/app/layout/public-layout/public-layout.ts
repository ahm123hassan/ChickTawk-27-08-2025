import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Footer } from '../footer/footer';
import { SharedModule } from '../../shared/shared-module';
import { PublicHeader } from '../public-header/public-header';

@Component({
  selector: 'app-public-layout',
  imports: [
    CommonModule,
    RouterModule,
    PublicHeader,
    Footer,
    SharedModule
  ],
  templateUrl: './public-layout.html',
  styleUrl: './public-layout.css'
})
export class PublicLayout {

}
