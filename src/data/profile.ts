import content from './portfolio-content.json';
import { LocalizedText } from '../types/portfolio';

export interface ProfileContent {
  name: string;
  handle: string;
  avatarSrc?: string;
  location: LocalizedText;
  positioning: LocalizedText;
  heroHeadline: LocalizedText;
  summary: LocalizedText;
  aboutNarrative: {
    id: string[];
    en: string[];
    zh: string[];
  };
  links: {
    email: string;
    linkedin: string;
    dribbble: string;
    slides: string;
    drive: string;
  };
}

export const profileData: ProfileContent = content.profile;
