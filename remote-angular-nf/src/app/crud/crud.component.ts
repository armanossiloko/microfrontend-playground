import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
// import { ThemeSyncService } from '../services/theme-sync.service';

@Component({
  selector: 'app-crud',
  imports: [ CommonModule, RouterModule, ],
  templateUrl: './crud.component.html',
  styleUrl: './crud.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class CrudComponent {
  // constructor(
  //   private themeSync: ThemeSyncService
  // ) {}
}
