import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-error',
  standalone: true,
  templateUrl: './error.html',
  styleUrl: './error.scss',
})
export class ErrorComponent implements OnInit {
  errorMessage: string = 'The requested application failed to load.';
  errorDetails: string = 'No additional error details available.';
  showDetails: boolean = false;
  appId: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Get error details from route if available
    this.route.queryParams.subscribe(params => {
      if (params['message']) {
        this.errorMessage = params['message'];
      }
      
      if (params['details']) {
        this.errorDetails = params['details'];
      }
      
      if (params['appId']) {
        this.appId = params['appId'];
      }
    });
  }

  retry(): void {
    if (this.appId) {
      this.router.navigate(['/' + this.appId]);
    } else {
      window.location.reload();
    }
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }
}