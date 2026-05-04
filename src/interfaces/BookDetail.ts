import { ObjectKeyStringValue } from '../types';
import { Links } from './Links';

export interface BookDetail {
  key: string;
  title: string;
  description?: string | { type: string; value: string };
  subjects?: string[];
  subject_places?: string[];
  covers?: number[];
  authors?: Array<{ author: ObjectKeyStringValue<string> }>;
  links?: Array<Links>;
}
