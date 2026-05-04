import { AuthorBio } from './AuthorBio';

export interface AuthorDetail {
  key: string;
  name: string;
  personal_name?: string;
  birth_date?: string;
  death_date?: string;
  bio?: string | AuthorBio;
  photos?: number[];
  alternate_names?: string[];
}
