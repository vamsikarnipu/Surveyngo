using { my.persons as my } from '../db/schema';

service CatalogService {
  entity Person as projection on my.Person;
}

