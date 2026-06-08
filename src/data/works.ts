export interface Work {
  id: string;
  title: string;
  titleEs: string;
  description: string;
  descriptionEs: string;
  tags: string[];
  tagsEs: string[];
  url?: string;
  images: string[];
  accent?: string;
}

export const works: Work[] = [
  {
    id: 'nova',
    title: 'Nova',
    titleEs: 'Nova',
    description:
      'Nova is a next-generation fintech platform redefining how individuals and businesses manage wealth through AI-powered insights.',
    descriptionEs:
      'Nova es una plataforma fintech de próxima generación que redefine cómo individuos y empresas gestionan su riqueza a través de información impulsada por IA.',
    tags: ['Branding', 'Website design', 'Product design'],
    tagsEs: ['Marca', 'Diseño web', 'Diseño de producto'],
    images: ['/images/works/nova-1.jpg', '/images/works/nova-2.jpg'],
    accent: '#e8f0fe',
  },
  {
    id: 'meridian',
    title: 'Meridian',
    titleEs: 'Meridian',
    description:
      'Meridian is the infrastructure powering autonomous logistics networks by enabling decentralized route optimization around the clock.',
    descriptionEs:
      'Meridian es la infraestructura que impulsa redes logísticas autónomas mediante la optimización descentralizada de rutas las 24 horas.',
    tags: ['Website design'],
    tagsEs: ['Diseño web'],
    images: ['/images/works/meridian-1.jpg'],
    accent: '#f0f4e8',
  },
  {
    id: 'atlas',
    title: 'Atlas',
    titleEs: 'Atlas',
    description:
      'Atlas envisions a world where data is truly portable, accessible to everyone, and more secure than ever before.',
    descriptionEs:
      'Atlas imagina un mundo donde los datos son verdaderamente portables, accesibles para todos y más seguros que nunca.',
    tags: ['Branding', 'Product design'],
    tagsEs: ['Marca', 'Diseño de producto'],
    images: ['/images/works/atlas-1.jpg', '/images/works/atlas-2.jpg', '/images/works/atlas-3.jpg'],
    accent: '#fef3e8',
  },
  {
    id: 'solara',
    title: 'Solara',
    titleEs: 'Solara',
    description:
      'Solara is a financial platform that offers a regulatory-compliant, renewable-backed energy credit protocol with a native yield mechanism.',
    descriptionEs:
      'Solara es una plataforma financiera que ofrece un protocolo de créditos de energía renovable con cumplimiento regulatorio y un mecanismo de rendimiento nativo.',
    tags: ['Branding', 'Website design', 'Product design'],
    tagsEs: ['Marca', 'Diseño web', 'Diseño de producto'],
    images: ['/images/works/solara-1.jpg'],
    accent: '#1a1a1a',
  },
];
