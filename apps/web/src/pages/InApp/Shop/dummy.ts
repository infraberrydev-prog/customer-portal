import MetroDentalFamily from "assets/products/MetroDental/family-package-img.png";
import MetroDentalPlatinum from "assets/products/MetroDental/platinum-pass-img.png";
import MetroDentalWhite from "assets/products/MetroDental/white-pass-img.png";
import MyHealthLifestyle from "assets/products/MyHealth/my-lifestyle-img.png";
import MyHealthWellness from "assets/products/MyHealth/my-wellness-img.png";
import MyHealthThyroid from "assets/products/MyHealth/thyroid-test-package-img.png";
import MaxiHealthAccess from "assets/products/MaxiHealth/prima-access-img.png";
import MaxiHealthConsult from "assets/products/MaxiHealth/prima-consult-img.png";
import MaxiHealthElite from "assets/products/MaxiHealth/prima-elite-img.png";

export const brandsList = [
  { 
    name: "MetroDental", 
    quantity: 3, 
    status: "locked",
    products: [
      {
        label: "MetroDental Family Dental Care Package",
        price: 8016.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MetroDentalFamily,
      },
      {
        label: "MetroDental Platinum Pass",
        price: 4670.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MetroDentalPlatinum,
      },
      {
        label: "MetroDental White Pass",
        price: 2200.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MetroDentalWhite,
      },
    ],
  },
  { 
    name: "MyHealth", 
    quantity: 3, 
    status: "active",
    products: [
      {
        label: "MyWellness+",
        price: 1385.00,
        description: "A medical check-up package with additional metabolic screening tests to better monitor an individual’s overall health. This package is a great option if you’re looking for a complete annual physical exam that can get a clearer picture of your health because it is specifically designed for the needs of young adults, adult men, or adult women.",
        image: MyHealthWellness,
      },
      {
        label: "MyLifestyle+",
        price: 10761.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MyHealthLifestyle,
      },
      {
        label: "Thyroid Test Package",
        price: 2200.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MyHealthThyroid,
      },
    ],
  },
  { 
    name: "MaxiHealth", 
    quantity: 3, 
    status: "active",
    products: [
      {
        label: "PRIMA Consult - Regular Check-ups",
        price: 999.00,
        description: "Take charge of your health with PRIMA Consult by MaxiHealth, the starter care package for individuals of all ages—newborns to seniors. For just ₱999.00, you gain unlimited access to medical consultations and essential health benefits, giving you peace of mind for an entire year.",
        image: MaxiHealthConsult,
      },
      {
        label: "PRIMA Access For Lab Tests",
        price: 9999.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MaxiHealthAccess,
      },
      {
        label: "PRIMA Elite For Advanced Diagnostics",
        price: 19999.00,
        description: "Lorem ipsum dolor sit amet, conset fluetuer adipiscing elit aef",
        image: MaxiHealthElite,
      },
    ],
  },
];