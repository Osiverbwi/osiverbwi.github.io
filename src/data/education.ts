import { EducationItem } from '../types/portfolio';

export const educationList: EducationItem[] = [
  {
    id: 'bpvp-banyuwangi',
    institution: 'Balai Pelatihan Vokasi Dan Produktivitas (BPVP) Banyuwangi',
    program: {
      id: 'Pelatihan Kejuruan Desain Grafis',
      en: 'Vocational Training in Graphic Design',
      zh: '平面设计职业技能培训',
    },
    period: '2019',
    location: 'Banyuwangi, Jawa Timur',
    notes: {
      id: 'Pelatihan kejuruan berfokus pada fondasi desain grafis, komunikasi visual, dan kesiapan produksi desain.',
      en: 'Vocational training focused on graphic design fundamentals, visual communication, and production readiness.',
      zh: '专注于平面设计基础、视觉传达及设计制作实务的职业培训课程。',
    },
  },
  {
    id: 'man-1-banyuwangi',
    institution: 'MAN 1 Banyuwangi',
    program: {
      id: 'Jurusan Ilmu Pengetahuan Alam (IPA)',
      en: 'Natural Sciences Track (IPA)',
      zh: '自然科学方向 (IPA)',
    },
    period: '2013 – 2016',
    location: 'Banyuwangi, Jawa Timur',
    notes: {
      id: 'Pendidikan menengah atas dengan latar belakang sains dan pemecahan masalah analitis.',
      en: 'Upper secondary education providing an analytical science foundation.',
      zh: '高中阶段理科教育，奠定了良好的逻辑分析与理科基础。',
    },
  },
];
