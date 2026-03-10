import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FooterComponent } from '../../components/footer/footer';
import { NavbarComponent } from '../../components/navbar/navbar';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink, NavbarComponent],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class InicioComponent {

  servicios = [
    {
      icono: 'bi-cup-hot',
      titulo: 'Café de Origen',
      desc: 'Granos seleccionados directamente de los mejores productores de Perú, Colombia y Etiopía con puntuación SCA +85.',
      color: '#c47d3e'
    },
    {
      icono: 'bi-fire',
      titulo: 'Tostado Artesanal',
      desc: 'Cada lote tostado a mano en nuestra planta. Perfiles de sabor únicos preservados con precisión.',
      color: '#e8a94d'
    },
    {
      icono: 'bi-truck',
      titulo: 'Delivery Express',
      desc: 'Envíos a domicilio en Lima dentro de 24 horas. Tu café llega fresco, sellado al vacío.',
      color: '#6b3a2a'
    },
    {
      icono: 'bi-mortarboard',
      titulo: 'Talleres de Cata',
      desc: 'Aprende a descubrir los matices del café especialidad con nuestros baristas certificados Q-Grader.',
      color: '#c47d3e'
    },
  ];

  origenes = [
    { pais: 'Perú',     region: 'Cajamarca',      nota: 'Honey · Caramelo & Durazno',   flag: '🇵🇪' },
    { pais: 'Etiopía',  region: 'Yirgacheffe',    nota: 'Natural · Jazmín & Frutos rojos', flag: '🇪🇹' },
    { pais: 'Colombia', region: 'Huila',           nota: 'Lavado · Cítrico & Chocolate', flag: '🇨🇴' },
    { pais: 'Kenia',    region: 'Kiambu AA',       nota: 'Lavado · Grosella & Miel',     flag: '🇰🇪' },
    { pais: 'Perú',     region: 'Amazonas',        nota: 'Natural · Vainilla & Ciruela', flag: '🇵🇪' },
    { pais: 'Guatemala',region: 'Antigua',         nota: 'Lavado · Nuez & Naranja',      flag: '🇬🇹' },
  ];

  testimonios = [
    { nombre: 'María G.',   cargo: 'Chef Ejecutiva',       texto: 'Cambió completamente mi perspectiva del café. El Geisha etíope es una experiencia sensorial única.', stars: 5, avatar: 'M' },
    { nombre: 'Carlos R.',  cargo: 'Barista Profesional',  texto: 'La calidad es brutal. Cada lote llega con sus notas de cata y el perfil de tueste. Muy serio el trabajo.', stars: 5, avatar: 'C' },
    { nombre: 'Lucía P.',   cargo: 'Emprendedora',         texto: 'La suscripción es lo mejor. Cada semana llega una sorpresa. Ya no puedo tomar café de otra marca.', stars: 5, avatar: 'L' },
    { nombre: 'Diego M.',   cargo: 'Ingeniero de Software', texto: 'El Cold Brew concentrate me salvó las madrugadas. Excelente relación calidad-precio.', stars: 5, avatar: 'D' },
  ];

  pasos = [
    { num: '01', titulo: 'Elige tu café', desc: 'Selecciona entre 12+ orígenes únicos según tu perfil de sabor favorito.' },
    { num: '02', titulo: 'Lo tostamos', desc: 'Tostamos tu pedido en el día para garantizar máxima frescura.' },
    { num: '03', titulo: 'Lo sellamos', desc: 'Empaque al vacío con válvula desgasificadora para preservar los aromas.' },
    { num: '04', titulo: 'Lo recibes', desc: 'Delivery express en Lima o envío nacional en 48-72 horas.' },
  ];
}
