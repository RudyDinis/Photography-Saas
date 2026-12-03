import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../components/header/header';

@Component({
  imports: [Header, RouterLink],
  selector: 'app-pricing',
  styleUrl: './pricing.scss',
  templateUrl: './pricing.html',
})
export class Pricing {}
