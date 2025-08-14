using { cuid } from '@sap/cds/common';


namespace my.persons;

entity Person {
      key ID:UUID;
      name                    : String(100);
      age                     : Integer;
      gender                  : String(10);
      maritalStatus           : String(20);
      familyMembers           : Integer;
      city                    : String(50);
      currentAddress          : String(255);
      contactNumber           : String(20);
      emergencyContactName    : String(100);
      emergencyContactNumber  : String(20);
      nationalId              : String(50);
      occupation              : String(100);
      monthlyIncome           : Decimal(10,2);
      educationLevel          : String(50);
      healthConditions        : String(255);
      skills                  : String(255);
      assistanceRequired      : String(255); // CSV format
}
