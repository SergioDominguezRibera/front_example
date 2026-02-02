import {Component, ViewEncapsulation, OnInit} from '@angular/core';

import {MainPageServices} from './services/mainPage.services';


@Component({
    selector     : 'app-mainPage',
    templateUrl  : './mainPage.component.html',
    styleUrls: ['./mainPage.component.css'],
    encapsulation: ViewEncapsulation.None
})
export class MainPageComponent implements OnInit{

  constructor(private readonly _mainPageServices: MainPageServices) { }

  ngOnInit(): void {
    this._mainPageServices.getData().subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.error("Ha surgido un error: ", err);
      }
    });
  }
}
