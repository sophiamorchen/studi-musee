import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { States } from '../services/states';

@Component({
  selector: 'app-header',
  imports: [FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(private statesService : States){}

  sname = '';

  cal: number = 0

  state !: number;

  increment() {
    this.cal++
  }

  getState() {
    this.state = this.statesService.getState()
    console.log(this.state)
  }
  setState() {
    this.statesService.setState(this.cal)
  }
}
