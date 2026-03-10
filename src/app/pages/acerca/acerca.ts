import { Component } from '@angular/core';
import { FooterComponent } from '../../components/footer/footer';
import { NavbarComponent } from '../../components/navbar/navbar';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-acerca',
  standalone: true,
  imports: [NavbarComponent, FooterComponent, RouterLink],
  templateUrl: './acerca.html',
  styleUrl: './acerca.css'
})
export class AcercaComponent {

  equipo = [
    { nombre: 'Diego Ríos',    rol: 'Fundador & Head Roaster',       img: 'https://i.pravatar.cc/150?img=11', bio: 'Barista campeón nacional 2017. Viajó 3 años por fincas de Perú, Etiopía y Colombia antes de fundar OrigenCafé.' },
    { nombre: 'Ana Flores',    rol: 'Q-Grader & Catadora',           img: 'https://i.pravatar.cc/150?img=5',  bio: 'Una de las 12 mujeres Q-Grader certificadas en el Perú. Responsable de seleccionar cada lote que entra al catálogo.' },
    { nombre: 'Mateo Torres',  rol: 'Barista Especialista',          img: 'https://i.pravatar.cc/150?img=12', bio: 'Especialista en métodos de extracción. Diseña los perfiles de preparación incluidos en cada bolsa de café.' },
    { nombre: 'Sofía Castro',  rol: 'Relaciones con Productores',    img: 'https://i.pravatar.cc/150?img=9',  bio: 'Coordina directamente con las 18 fincas aliadas. Habla quechua y visita cada productor al menos 2 veces al año.' },
    { nombre: 'Luis Paredes',  rol: 'Logística & Operaciones',       img: 'https://i.pravatar.cc/150?img=15', bio: 'Garantiza que cada pedido llegue fresco en tiempo récord. Diseñó nuestro sistema de empaque al vacío.' },
    { nombre: 'Valeria Quispe',rol: 'Community & Marketing',         img: 'https://i.pravatar.cc/150?img=20', bio: 'Construye la comunidad OrigenCafé. Organiza talleres de cata y conecta a los amantes del café en Lima.' },
  ];

  valores = [
    { icono: '🌱', titulo: 'Sostenibilidad',   desc: 'Trabajamos solo con fincas que respetan el medioambiente, usan compostaje y minimizan el uso de agroquímicos.' },
    { icono: '🔬', titulo: 'Trazabilidad',     desc: 'Cada bolsa tiene el código del lote, la finca, el productor, la altitud y la fecha de tueste. Sin secretos.' },
    { icono: '🤝', titulo: 'Comercio Justo',   desc: 'Pagamos entre 30-50% más del precio de mercado a nuestros productores. Ellos son los héroes de esta historia.' },
    { icono: '🎯', titulo: 'Excelencia',       desc: 'Solo trabajamos con granos que superan 85 puntos en la escala SCA. Si no pasa el cupping, no entra al catálogo.' },
  ];

  hitos = [
    { anio: '2019', titulo: 'El inicio', desc: 'Diego funda OrigenCafé desde su cocina en Miraflores con 3 fincas aliadas y un tostador de 1 kg.' },
    { anio: '2020', titulo: 'Primera finca propia', desc: 'Establecemos alianza exclusiva con la finca El Paraíso en Cajamarca, nuestra primera relación directa.' },
    { anio: '2021', titulo: 'Expansión', desc: 'Llegamos a 500 clientes recurrentes y abrimos nuestro laboratorio de cata en San Isidro.' },
    { anio: '2022', titulo: 'Q-Grader', desc: 'Ana Flores obtiene su certificación Q-Grader, elevando nuestros estándares de selección al máximo nivel.' },
    { anio: '2023', titulo: 'Reconocimiento', desc: 'Ganamos el premio "Mejor Tostador Artesanal del Perú" en los National Coffee Awards.' },
    { anio: '2024', titulo: 'Hoy', desc: 'Más de 3,000 clientes, 18 fincas aliadas, 8 regiones y el mejor café de especialidad del país.' },
  ];

  certificaciones = [
    { nombre: 'SCA Member',          desc: 'Miembros activos de la Specialty Coffee Association', icono: '🏅' },
    { nombre: 'RAS Certified',       desc: 'Red de Agricultura Sostenible — producción responsable', icono: '🌿' },
    { nombre: 'Fair Trade',          desc: 'Precios justos garantizados para todos nuestros productores', icono: '⚖️' },
    { nombre: 'Rainforest Alliance', desc: 'Comprometidos con la conservación de ecosistemas', icono: '🌳' },
    { nombre: 'Cup of Excellence',   desc: 'Jueces participantes en competencias internacionales', icono: '🏆' },
    { nombre: 'Q-Grader Certified',  desc: 'Evaluación profesional de calidad en cada lote', icono: '🔬' },
  ];

  proceso = [
    { paso: '01', icono: '🌄', titulo: 'Selección en origen',    desc: 'Visitamos cada finca personalmente. Solo seleccionamos el 5% mejor de cada cosecha, con puntuación SCA +85.' },
    { paso: '02', icono: '🚚', titulo: 'Transporte controlado',  desc: 'El café viaja en sacos de yute con control de temperatura y humedad. Llega a nuestra planta en máximo 48 horas.' },
    { paso: '03', icono: '🔥', titulo: 'Tueste artesanal',       desc: 'Cada lote se tuesta manualmente según su perfil. Usamos curvas de temperatura únicas para cada origen.' },
    { paso: '04', icono: '📦', titulo: 'Empaque al vacío',       desc: 'Sellado al vacío con válvula desgasificadora en menos de 2 horas post-tueste. Máxima frescura garantizada.' },
    { paso: '05', icono: '🏍️', titulo: 'Delivery express',      desc: 'En Lima, tu café llega en 24 horas. Para provincias, 48-72 horas vía courier especializado.' },
    { paso: '06', icono: '☕', titulo: 'Tu taza perfecta',       desc: 'Incluimos guía de preparación personalizada según el origen y el nivel de tueste de tu pedido.' },
  ];
}
