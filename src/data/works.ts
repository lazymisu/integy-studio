export interface Work {
  id: string;
  title: string;
  titleEs: string;
  description: string;
  descriptionEs: string;
  tags: string[];
  tagsEs: string[];
  url?: string;
  logo?: string;   // small square icon shown in the modal panel
  images: string[];
  accent?: string;
}

export const works: Work[] = [
  {
    id: 'valencia-piscinas',
    title: 'Valencia Piscinas',
    titleEs: 'Valencia Piscinas',
    description:
      'Web design and development for Valencia Piscinas, a company specializing in the construction and installation of pools, jacuzzis, and water features.',
    descriptionEs:
      'Diseño y desarrollo web para Valencia Piscinas, empresa especializada en la construcción e instalación de piscinas, jacuzzis y caídas de agua.',
    tags: ['Web Design', 'Web Development'],
    tagsEs: ['Diseño web', 'Desarrollo web'],
    url: 'http://www.ntosolutions.com/valenciapiscinas/',
    images: [],
  },
  {
    id: 'gylsac',
    title: 'Gylsac',
    titleEs: 'Gylsac',
    description:
      'Corporate web design and development for Gylsac, a Peruvian company providing integrated business solutions.',
    descriptionEs:
      'Diseño y desarrollo web corporativo para Gylsac, empresa peruana dedicada a brindar soluciones empresariales integrales.',
    tags: ['Web Design', 'Web Development'],
    tagsEs: ['Diseño web', 'Desarrollo web'],
    url: 'http://www.gylsac.com/',
    images: [],
  },
  {
    id: 'gandia',
    title: 'Gandía',
    titleEs: 'Gandía',
    description:
      'Web design and development for Gandía, a personalized transport service company operating in Lima, Peru.',
    descriptionEs:
      'Diseño y desarrollo web para Gandía, empresa de servicio de transporte personalizado con operaciones en Lima, Perú.',
    tags: ['Web Design', 'Web Development'],
    tagsEs: ['Diseño web', 'Desarrollo web'],
    url: 'http://www.gandia.com.pe/',
    images: [],
  },
  {
    id: 'prodiel',
    title: 'Prodiel SAC',
    titleEs: 'Prodiel SAC',
    description:
      'Web design and development for Prodiel SAC, a company specializing in comprehensive electrical materials solutions.',
    descriptionEs:
      'Diseño y desarrollo web para Prodiel SAC, empresa especializada en soluciones integrales de materiales eléctricos.',
    tags: ['Web Design', 'Web Development'],
    tagsEs: ['Diseño web', 'Desarrollo web'],
    url: 'http://www.prodielsac.com/',
    images: [],
  },
  {
    id: 'placeholder-5',
    title: 'Placeholder E',
    titleEs: 'Placeholder E',
    description: 'Placeholder project for layout position 5 (center of 3-col row).',
    descriptionEs: 'Proyecto placeholder para la posición 5 (centro de fila de 3 columnas).',
    tags: ['Placeholder'],
    tagsEs: ['Placeholder'],
    images: [],
  },
  {
    id: 'placeholder-6',
    title: 'Placeholder F',
    titleEs: 'Placeholder F',
    description: 'Placeholder project for layout position 6 (right of 3-col row).',
    descriptionEs: 'Proyecto placeholder para la posición 6 (derecha de fila de 3 columnas).',
    tags: ['Placeholder'],
    tagsEs: ['Placeholder'],
    images: [],
  },
];
