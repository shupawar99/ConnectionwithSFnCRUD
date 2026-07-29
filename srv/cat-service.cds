using {ECEmploymentInformation as externalSF} from './external/ECEmploymentInformation';

@odata
service CatalogService {
  entity Books {
    key ID     : Integer;
        title  : String;
        author : String;
  }

  entity EmpJob        as
    projection on externalSF.EmpJob {
      userId,
      seqNumber,
      startDate,
      businessUnit,
      company,
      jobTitle,
      location,
      timezone,
      employmentNav
    }

  entity EmpEmployment as
    projection on externalSF.EmpEmployment {
      personIdExternal,
      userId
    }

  entity EmpJobDB {
    key userId       : String;
        businessUnit : String;
        seqNumber    : String;
        company      : String;
        jobTitle     : String;
        location     : String;
        timezone     : String;
        startDate    : String;
  }
}
