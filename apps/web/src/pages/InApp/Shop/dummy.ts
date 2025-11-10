import { BrandDetails } from "./Catalog/Products/ViewProductList/ViewProductList";

// import MetroDentalLogo from "assets/products/MetroDental/metro-dental-logo.png";
import MetroDentalLogo from "assets/products/MetroDental/metrodental-logo.svg";
import MetroDentalFamily from "assets/products/MetroDental/family-package-img.png";
import MetroDentalPlatinum from "assets/products/MetroDental/platinum-pass-img.png";
import MetroDentalWhite from "assets/products/MetroDental/white-pass-img.png";

// import MyHealthLogo from "assets/products/MyHealth/myhealth-logo.png";
import MyHealthLogo from "assets/products/MyHealth/myhealth-logo.svg";
import MyHealthLifestyle from "assets/products/MyHealth/my-lifestyle-img.png";
import MyHealthWellness from "assets/products/MyHealth/my-wellness-img.png";
import MyHealthThyroid from "assets/products/MyHealth/thyroid-test-package-img.png";

// import MaxiHealthLogo from "assets/products/MaxiHealth/maxihealth-logo.png";
import MaxiHealthLogo from "assets/products/MaxiHealth/maxihealth-logo.svg";
import MaxiHealthAccess from "assets/products/MaxiHealth/prima-access-img.png";
import MaxiHealthConsult from "assets/products/MaxiHealth/prima-consult-img.png";
import MaxiHealthElite from "assets/products/MaxiHealth/prima-elite-img.png";

export const brandsList: BrandDetails[] = [
  { 
    name: "MetroDental", 
    quantity: 3, 
    status: "locked",
    logo: MetroDentalLogo,
    products: [
      {
        url: "family-dental-care-package",
        label: "MetroDental Family Dental Care Package",
        price: 8016.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MetroDentalFamily,
        benefits: [
          "There’s nothing more satisfying than seeing a loved one’s beautiful smile. Help your family maintain the cleanliness and health of their pearly whites with the Family Dental Care package from Metro Dental.",
          "Metro Dental is the largest chain of dental clinics in the Philippines, touting top-of-the-line dental care technology at par with global standards.",
          "The card lets you and your family enjoy four (4) dental consultations, four (4) dental oral prophylaxis (mild, moderate, severe), and four (4) fluoride treatments with Metro Dental's resident dentists for only P8,016.",
        ],
      },
      {
        url: "platinum-pass",
        label: "MetroDental Platinum Pass",
        price: 4670.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MetroDentalPlatinum,
        benefits: [
          "There’s nothing more satisfying than seeing a loved one’s beautiful smile. Help your family maintain the cleanliness and health of their pearly whites with the Family Dental Care package from Metro Dental.",
          "Metro Dental is the largest chain of dental clinics in the Philippines, touting top-of-the-line dental care technology at par with global standards.",
          "The card lets you and your family enjoy four (4) dental consultations, four (4) dental oral prophylaxis (mild, moderate, severe), and four (4) fluoride treatments with Metro Dental's resident dentists for only P8,016.",
        ],
      },
      {
        url: "white-pass",
        label: "MetroDental White Pass",
        price: 2200.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MetroDentalWhite,
        benefits: [
          "There’s nothing more satisfying than seeing a loved one’s beautiful smile. Help your family maintain the cleanliness and health of their pearly whites with the Family Dental Care package from Metro Dental.",
          "Metro Dental is the largest chain of dental clinics in the Philippines, touting top-of-the-line dental care technology at par with global standards.",
          "The card lets you and your family enjoy four (4) dental consultations, four (4) dental oral prophylaxis (mild, moderate, severe), and four (4) fluoride treatments with Metro Dental's resident dentists for only P8,016.",
        ],
      },
    ],
  },
  { 
    name: "MyHealth", 
    quantity: 3, 
    status: "active",
    logo: MyHealthLogo,
    products: [
      {
        url: "my-wellness",
        label: "MyWellness+",
        price: 1385.00,
        description: "A medical check-up package with additional metabolic screening tests to better monitor an individual’s overall health. This package is a great option if you’re looking for a complete annual physical exam that can get a clearer picture of your health because it is specifically designed for the needs of young adults, adult men, or adult women.",
        image: MyHealthWellness,
        benefits: [
          "Laboratory Tests",
          "Imaging Service",
          "Special Examinations",
          "Added Perks",
        ],
      },
      {
        url: "my-lifestyle",
        label: "MyLifestyle+",
        price: 10761.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MyHealthLifestyle,
        benefits: [
          "Laboratory Tests",
          "Imaging Service",
          "Special Examinations",
          "Added Perks",
        ],
      },
      {
        url: "thyroid-test-package",
        label: "Thyroid Test Package",
        price: 2200.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MyHealthThyroid,
        benefits: [
          "Laboratory Tests",
          "Imaging Service",
          "Special Examinations",
          "Added Perks",
        ],
      },
    ],
  },
  { 
    name: "MaxiHealth", 
    quantity: 3, 
    status: "active",
    logo: MaxiHealthLogo,
    products: [
      {
        url: "prima-consult",
        label: "PRIMA Consult - Regular Check-ups",
        price: 999.00,
        description: "Take charge of your health with PRIMA Consult by MaxiHealth, the starter care package for individuals of all ages—newborns to seniors. For just ₱999.00, you gain unlimited access to medical consultations and essential health benefits, giving you peace of mind for an entire year.",
        image: MaxiHealthConsult,
        benefits: [
          "You or your beneficiaries will get a cash benefit of your chosen coverage when you are either diagnosed with any of the covered 5 Major Critical Illness or untimely demise.",
          "Medical tests needed! Get covered in minutes.",
          "Affordable and straight-forward pricing based on your age.",
        ],
      },
      {
        url: "prima-access",
        label: "PRIMA Access For Lab Tests",
        price: 9999.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MaxiHealthAccess,
        benefits: [
          "You or your beneficiaries will get a cash benefit of your chosen coverage when you are either diagnosed with any of the covered 5 Major Critical Illness or untimely demise.",
          "Medical tests needed! Get covered in minutes.",
          "Affordable and straight-forward pricing based on your age.",
        ],
      },
      {
        url: "prima-elite",
        label: "PRIMA Elite For Advanced Diagnostics",
        price: 19999.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MaxiHealthElite,
        benefits: [
          "You or your beneficiaries will get a cash benefit of your chosen coverage when you are either diagnosed with any of the covered 5 Major Critical Illness or untimely demise.",
          "Medical tests needed! Get covered in minutes.",
          "Affordable and straight-forward pricing based on your age.",
        ],
      },
    ],
  },
];