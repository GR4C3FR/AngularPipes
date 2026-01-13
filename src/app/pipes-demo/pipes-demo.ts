import { AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, JsonPipe, KeyValuePipe, LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { interval } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pipes-demo',
  imports: [DatePipe, UpperCasePipe, LowerCasePipe, CurrencyPipe, SlicePipe, AsyncPipe, DecimalPipe, PercentPipe, TitleCasePipe, KeyValuePipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  // date pipe
  presentDate = new Date();

  // currency pipe
  price = 20000;

  // slicepipe
  Fruits = ['Apple', 'Orange', 'Grapes', 'Mango', 'Kiwi', 'Pomegranate'];

  // async pipe
  time$ = interval(1000).pipe(map(val => new Date()));

  // decimal pipe
  decimalNum1: number = 8.7589623;
  decimalNum2: number = 5.43;

  // percent pipe
  percent1 = 0.259;
  percent2 = 1.3495;

  // keyvalue pipe
  map = new Map([
    ['name', 'John'],
    ['age', '30'],
    ['city', 'New York']
  ]);
}
