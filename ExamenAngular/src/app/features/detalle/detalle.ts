import { Component, OnInit } from '@angular/core';
import { CommonModule, UpperCasePipe, LowerCasePipe, DatePipe, JsonPipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VillanosService } from '../../services/service';
import { VillanoDetalle } from '../../services/model';

@Component({
  selector: 'app-detalle',
  imports: [CommonModule, UpperCasePipe, LowerCasePipe, DatePipe, JsonPipe, RouterLink, DecimalPipe],
  templateUrl: './detalle.html'
})

export class Detalle implements OnInit {
  loading = true;
  error = null;
  VillanoDetalle: VillanoDetalle = {} as VillanoDetalle;

  constructor(private villanosService: VillanosService) { }
  ngOnInit(): void {
    this.loadVillano();
  }

  loadVillano() {
    this.villanosService.getVillano().subscribe({
      next: (VillanoDetalle) => {
        this.VillanoDetalle = VillanoDetalle;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error cargando villano', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

}
