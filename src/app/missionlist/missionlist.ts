import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

import { SpacexService } from '../spacex';
import { Mission } from '../mission';
import { Missionfilter } from '../missionfilter/missionfilter';

@Component({
  selector: 'app-missionlist',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, Missionfilter],
  templateUrl: './missionlist.html',
  styleUrl: './missionlist.css'
})
export class Missionlist implements OnInit {
  missions: Mission[] = [];

  constructor(
    private spacexService: SpacexService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAllMissions();
  }

  loadAllMissions(): void {
    this.spacexService.getAllMissions().subscribe({
      next: (data) => {
        this.missions = data;
      },
      error: (err) => {
        console.error('Error loading missions:', err);
      }
    });
  }

  onYearSelected(year: string): void {
    if (!year) {
      this.loadAllMissions();
      return;
    }

    this.spacexService.getMissionsByYear(year).subscribe({
      next: (data) => {
        this.missions = data;
      },
      error: (err) => {
        console.error('Error filtering missions by year:', err);
      }
    });
  }

  viewDetails(mission: Mission): void {
    this.router.navigate(['/details', mission.flight_number], {
      state: { mission: mission }
    });
  }
}