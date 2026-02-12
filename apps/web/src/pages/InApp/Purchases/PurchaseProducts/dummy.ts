import MyWellness from "assets/dummypurchases/my-wellness-img.png";
import ExecutiveDental from "assets/dummypurchases/executive-dental-checkup.png";
import NoProductImg from "assets/no-product.png";

export const dummyPurchases = [
  {
    id: 1,
    brandName: "MyHealth",
    productName: "MyWellness+",
    isNew: true,
    productImg: MyWellness,
    isActive: true,
    status: "Active",
    purchaseDate: "08-SEP-2025"
  },
  {
    id: 2,
    brandName: "MetroDental",
    productName: "Platinum Pass",
    isNew: false,
    productImg: ExecutiveDental,
    isActive: true,
    status: "Active",
    purchaseDate: "08-SEP-2025"
  },
  {
    id: 3,
    brandName: "LongProductName",
    productName: "This is an exmaple of a product",
    isNew: false,
    productImg: NoProductImg,
    isActive: false,
    status: "Expired",
    purchaseDate: "08-SEP-2025"
  },
]