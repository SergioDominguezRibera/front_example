import { Component, OnInit, ViewEncapsulation, OnDestroy } from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  imports: [
    RouterOutlet
  ],
  encapsulation: ViewEncapsulation.None
})
export class DashboardComponent implements OnInit, OnDestroy {

    /**
     * Constructor
     */
    constructor() { }

    /**
     * OnInit
     */
    ngOnInit(): void { }

    /**
     * OnDestroy
     */
    ngOnDestroy() { }

}
