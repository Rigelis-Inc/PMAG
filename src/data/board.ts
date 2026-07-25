export interface BoardMember {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
}

export const governingBoard: BoardMember[] = [
  {
    id: "samuel-amo-tobbin",
    name: "Dr. Samuel Amo Tobbin",
    role: "President, PMAG",
    image: "/assets/portraits/board/samuel-amo-tobbin.jpg",
    imageAlt: "Dr. Samuel Amo Tobbin, President of PMAG",
  },
  {
    id: "kofi-addo-agyekum",
    name: "Dr. Pharm. Kofi Addo Agyekum",
    role: "Vice President, PMAG",
    image: "/assets/portraits/board/kofi-addo-agyekum.jpg",
    imageAlt: "Dr. Pharm. Kofi Addo Agyekum, Vice President of PMAG",
  },
  {
    id: "lucia-addae",
    name: "Lady Dr. Lucia Addae",
    role: "Executive Secretary, PMAG",
    image: "/assets/portraits/board/lucia-addae.jpg",
    imageAlt: "Lady Dr. Lucia Addae, Executive Secretary of PMAG",
  },
];
