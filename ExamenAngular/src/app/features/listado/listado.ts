import { Component, OnInit } from '@angular/core';
import { CommonModule, UpperCasePipe, LowerCasePipe, DatePipe, JsonPipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VillanosService } from '../../services/service';
import { Villanos } from '../../services/model';

@Component({
  selector: 'app-listado',
  imports: [CommonModule, UpperCasePipe, LowerCasePipe, DatePipe, JsonPipe, DecimalPipe, RouterLink],
  templateUrl: './listado.html',
  styleUrl: './listado.css',
})
export class Listado implements OnInit {
  villanos: Villanos[] = [];
  loading = true;
  error = null;
  constructor(private villanosService: VillanosService) { }
  ngOnInit(): void {
    this.loadVillanos();
  }

  loadVillanos() {
    this.loading = true;
    this.error = null;
    this.villanos = [];

    this.villanosService.getVillanos().subscribe({
      next: (villanos) => this.villanos = villanos,
      error: (err) => {
        console.error('Error cargando héroe', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}
