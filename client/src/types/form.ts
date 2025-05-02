export interface FormStep {
  id: number;
  title: string;
  slug: string;
}

export const formSteps: FormStep[] = [
  {
    id: 1,
    title: "Contact Info",
    slug: "contact-info"
  },
  {
    id: 2,
    title: "Property Details",
    slug: "property-details"
  },
  {
    id: 3,
    title: "Financial Info",
    slug: "financial-info"
  },
  {
    id: 4,
    title: "Has FRM",
    slug: "has-frm"
  },
  {
    id: 5,
    title: "Address",
    slug: "address"
  },
  {
    id: 6,
    title: "Occupancy",
    slug: "occupancy"
  },
  {
    id: 7,
    title: "Disclaimer",
    slug: "disclaimer"
  },
  {
    id: 8,
    title: "Mortgages",
    slug: "mortgages"
  },
  {
    id: 9,
    title: "Offer Preview",
    slug: "offer-preview"
  },
  {
    id: 10,
    title: "Income",
    slug: "income"
  },
  {
    id: 11,
    title: "Other Information",
    slug: "other-information"
  },
  {
    id: 12,
    title: "Tasks",
    slug: "tasks"
  }
];

export interface ContactInfo {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  appliedBefore: "yes" | "no";
}

export interface PropertyDetails {
  estimatedValue: string;
  mortgageBalance: string;
  propertyType: string;
}

export interface FinancialInfo {
  creditScore: "under-500" | "500-539" | "540-579" | "580+";
  hasLatePayments: "yes" | "no";
}

export interface FinancialHistory {
  hadForeclosures: "yes" | "no";
  filedBankruptcy: "yes" | "no";
  madeModifications: "yes" | "no";
}

export interface Address {
  address: string;
}

export interface Occupancy {
  usage: "primary" | "secondary" | "investment";
  residentialAddress: string;
}

export interface Disclaimer {
  dateOfBirth: string;
  ssn: string;
  agreedToTerms: boolean;
}

export interface FormData {
  contactInfo: ContactInfo;
  propertyDetails: PropertyDetails;
  financialInfo: FinancialInfo;
  financialHistory: FinancialHistory;
  address: Address;
  occupancy: Occupancy;
  disclaimer: Disclaimer;
  [key: string]: any;
}

export const defaultFormData: FormData = {
  contactInfo: {
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    appliedBefore: "no"
  },
  propertyDetails: {
    estimatedValue: "",
    mortgageBalance: "",
    propertyType: ""
  },
  financialInfo: {
    creditScore: "580+",
    hasLatePayments: "no"
  },
  financialHistory: {
    hadForeclosures: "no",
    filedBankruptcy: "no",
    madeModifications: "no"
  },
  address: {
    address: ""
  },
  occupancy: {
    usage: "secondary",
    residentialAddress: ""
  },
  disclaimer: {
    dateOfBirth: "",
    ssn: "",
    agreedToTerms: false
  }
};
