export interface Minister {
  id: string;
  name: string;
  portfolio: string;
  image: string;
  imageAlt: string;
}

export const attendingMinisters: Minister[] = [
  {
    id: "elizabeth-ofosu-adjare",
    name: "Hon. Elizabeth Ofosu-Adjare",
    portfolio: "Minister for Trade, Agribusiness and Industry",
    image: "/assets/portraits/ministers/elizabeth-ofosu-adjare.jpg",
    imageAlt: "Hon. Elizabeth Ofosu-Adjare",
  },
  {
    id: "cassiel-ato-forson",
    name: "Hon. Cassiel Ato Forson",
    portfolio: "Minister for Finance",
    image: "/assets/portraits/ministers/cassiel-ato-forson.jpg",
    imageAlt: "Hon. Cassiel Ato Forson",
  },
  {
    id: "kwabena-mintah-akandoh",
    name: "Hon. Kwabena Mintah Akandoh",
    portfolio: "Minister for Health",
    image: "/assets/portraits/ministers/kwabena-mintah-akandoh.jpg",
    imageAlt: "Hon. Kwabena Mintah Akandoh",
  },
];
