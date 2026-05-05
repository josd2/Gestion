import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PagosService } from '../../core/services/pagos';

@Component({
  selector: 'app-pagos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pagos.html'
})
export class Pagos implements OnInit {
  service = inject(PagosService);

  pagos = signal<any[]>([]);

  tramiteId = 1;
  monto = 0;

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe((res: any) => {
      this.pagos.set(res);
    });
  }

  create() {
    this.service.create({
      tramite: { id: this.tramiteId },
      monto: this.monto
    }).subscribe(() => this.load());
  }
}