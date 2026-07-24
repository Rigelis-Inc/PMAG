export interface Speaker {
  id: string;
  name: string;
  role: string;
  title: string;
  image: string;
  imageAlt: string;
  priority: "primary" | "secondary";
}

export const speakers: Speaker[] = [
  {
    id: "mahama",
    name: "H.E. John Dramani Mahama",
    role: "Keynote Address",
    title: "President of the Republic of Ghana",
    image: "/assets/portraits/mahama.png",
    imageAlt: "H.E. John Dramani Mahama, keynote speaker",
    priority: "primary",
  },
  {
    id: "tobbin",
    name: "Dr. Samuel Amo Tobbin",
    role: "Address by the President of PMAG",
    title: "President, PMAG",
    image: "/assets/portraits/tobbin.jpeg",
    imageAlt: "Dr. Samuel Amo Tobbin, President of PMAG",
    priority: "secondary",
  },
];
