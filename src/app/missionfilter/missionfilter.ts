import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-missionfilter',
  standalone: true,
  imports: [FormsModule, MatInputModule, MatButtonModule],
  templateUrl: './missionfilter.html',
  styleUrl: './missionfilter.css'
})
export class Missionfilter {
  year: string = '';

  @Output() yearSelected = new EventEmitter<string>();

  searchByYear() {
    this.yearSelected.emit(this.year.trim());
  }
}