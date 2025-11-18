import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  numero1: string = "";
  numero2: string = "";
  resultado: string = "";

  constructor() {}

  // crear el metodo sumar declarar la variable y las mismas tranformar a float y el r a string
  sumar() {
    const n1 = parseFloat(this.numero1);
    const n2 = parseFloat(this.numero2);

    if (isNaN(n1) || isNaN(n2)) {
      this.resultado = "Error: ingrese números válidos";
      return;
    }

    this.resultado = (n1 + n2).toString();
  }

  restar() {
    const n1 = parseFloat(this.numero1);
    const n2 = parseFloat(this.numero2);

    if (isNaN(n1) || isNaN(n2)) {
      this.resultado = "Error: ingrese números válidos";
      return;
    }

    this.resultado = (n1 - n2).toString();
  }

  multiplicar() {
    const n1 = parseFloat(this.numero1);
    const n2 = parseFloat(this.numero2);

    if (isNaN(n1) || isNaN(n2)) {
      this.resultado = "Error: ingrese números válidos";
      return;
    }

    this.resultado = (n1 * n2).toString();
  }

  dividir() {
    const n1 = parseFloat(this.numero1);
    const n2 = parseFloat(this.numero2);

    if (isNaN(n1) || isNaN(n2)) {
      this.resultado = "Error: ingrese números válidos";
      return;
    }

    if (n2 === 0) {
      this.resultado = "Error: no se puede dividir entre cero";
      return;
    }

    this.resultado = (n1 / n2).toString();
  }
}
