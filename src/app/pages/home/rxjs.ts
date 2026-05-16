import { Component, OnInit } from '@angular/core';
import { from, interval } from 'rxjs';
import { filter, map, take } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  template: `<h2>rxjs</h2>`
})
export class AppComponent implements OnInit {

  ngOnInit() {

    const numbers = [1,2,3,4,5,6,7,8,9,10];

    from(numbers).pipe(

      filter(n => n % 2 === 0),

      map(n => n * 10)

    ).subscribe(result => {
      console.log("Filtered & Mapped:", result);
    });


    interval(1000).pipe(
      take(11)
    ).subscribe(n => {
      console.log("Interval number:", n);
    });

  }

}