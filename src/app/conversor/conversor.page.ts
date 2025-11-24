import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-conversor',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './conversor.page.html',
  styleUrls: ['./conversor.page.scss']
})
export class ConversorPage {
  
  quetzales: number | null = null;
  dolares: number | null = null;

  convertir() {
    if (this.quetzales !== null) {
      this.dolares = this.quetzales / 8;  // tipo de cambio correcto
    }
  }
}
