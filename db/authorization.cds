using {my.persons as my} from '../db/schema';

annotate my.Person with @restrict: [
    { grant: 'CREATE', to: 'writer' },
    { grant: ['READ', 'UPDATE'], to: 'admin1' },
    { grant: '*', to: 'admin2' }
];
