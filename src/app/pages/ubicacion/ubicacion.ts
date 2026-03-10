import { Component } from '@angular/core';
import { FooterComponent } from '../../components/footer/footer';
import { NavbarComponent } from '../../components/navbar/navbar';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ubicacion',
  standalone: true,
  imports: [NavbarComponent, FooterComponent, RouterLink],
  templateUrl: './ubicacion.html',
  styleUrl: './ubicacion.css'
})
export class UbicacionComponent {
  horarios = [
    { dia: 'Lunes – Viernes', hora: '7:00 am – 8:00 pm', abierto: true },
    { dia: 'Sábados',         hora: '8:00 am – 9:00 pm', abierto: true },
    { dia: 'Domingos',        hora: '9:00 am – 6:00 pm', abierto: true },
    { dia: 'Feriados',        hora: '10:00 am – 5:00 pm', abierto: true },
  ];

  transportes = [
    { icono: '🚇', tipo: 'Metro',    desc: 'Estación Ricardo Palma (Línea 1) — 5 min caminando' },
    { icono: '🚌', tipo: 'Bus',      desc: 'Rutas Av. Larco: 54, 83, 106 — parada frente al local' },
    { icono: '🚗', tipo: 'Auto',     desc: 'Estacionamiento gratuito en Parque Kennedy (100m)' },
    { icono: '🚲', tipo: 'Ciclovía', desc: 'Ciclovía Av. Larco pasa frente al local' },
  ];

  cobertura = [
    { zona: 'Miraflores',      tiempo: '30 min',  precio: 'Gratis desde S/ 30' },
    { zona: 'San Isidro',      tiempo: '40 min',  precio: 'Gratis desde S/ 30' },
    { zona: 'Surco',           tiempo: '45 min',  precio: 'Gratis desde S/ 30' },
    { zona: 'Barranco',        tiempo: '35 min',  precio: 'Gratis desde S/ 30' },
    { zona: 'La Molina',       tiempo: '50 min',  precio: 'Gratis desde S/ 30' },
    { zona: 'San Borja',       tiempo: '40 min',  precio: 'Gratis desde S/ 30' },
    { zona: 'Jesús María',     tiempo: '45 min',  precio: 'Gratis desde S/ 30' },
  ];

  estaAbiertoAhora(): boolean {
    const hora = new Date().getHours();
    return hora >= 7 && hora < 20;
  }
}
