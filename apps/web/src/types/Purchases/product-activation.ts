export interface ActivateProductParams {
  productCode: string;
  memberExternalId: string;
}

export interface ActivateProductData {
  purchase: {
    id: number;
    name: string;
    product: {
      id: number;
      name: string;
      image: string;
    }
  }
}

export interface SignUpParams {
  activationCode: string;
  email: string;
  firstName: string;
  middleName: string;
  lastName: string;
  extensionName: string;
  gender: string;
  birthDate: string;
  civilStatus: string
  currentAddress: {
    streetAddress: string;
    barangay: string;
    cityMunicipality: string;
    province: string;
    zipCode: string;
  },
  motherMaidenName: {
    firstName: string;
    middleName: string;
    lastName: string;
  },
  mobileNo: string;
}

export interface SignUpData {
  mediflexId: string;
  externalId: string;
  name: string;
}
