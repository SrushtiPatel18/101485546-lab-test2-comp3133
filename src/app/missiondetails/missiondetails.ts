import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';

import { SpacexService } from '../spacex';
import { Mission } from '../mission';

@Component({
  selector: 'app-missiondetails',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './missiondetails.html',
  styleUrl: './missiondetails.css'
})
export class Missiondetails implements OnInit {
  mission?: Mission;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private spacexService: SpacexService
  ) {}

  ngOnInit(): void {
    const navigationState = history.state;

    if (navigationState && navigationState.mission) {
      this.mission = navigationState.mission;
      return;
    }

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.spacexService.getAllMissions().subscribe({
      next: (data) => {
        const foundMission = data.find(
          (mission) => mission.flight_number === id
        );

        if (foundMission) {
          this.mission = foundMission;
        } else {
          this.errorMessage = 'Mission not found.';
        }
      },
      error: (err) => {
        console.error('Error loading mission details:', err);
        this.errorMessage = 'Unable to load mission details.';
      }
    });
  }
}