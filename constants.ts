import { Extracurricular, Announcement } from "./types";

export const SCHOOL_LOGO_PATH = "https://i.imgur.com/qZyL3sA.png";
export const SCHOOL_NAME = "SMK NEGERI 9 SEMARANG";

export const EXTRACURRICULARS: Extracurricular[] = [
  {
    id: 1,
    name: "Volly",
    description:
      "Latih kerjasama tim, kekuatan smash, dan kelincahan di lapangan voli.",
    image:
      "https://images.pexels.com/photos/1263426/pexels-photo-1263426.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    id: 2,
    name: "Basket",
    description:
      "Kembangkan skill dribble, shooting, dan kerja sama tim di lapangan.",
    image:
      "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    id: 3,
    name: "PSJ (Public Speaking & Jurnalistic)",
    description:
      "Asah kemampuan berbicara di depan umum dan tulis berita layaknya jurnalis handal.",
    image:
      "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    id: 4,
    name: "Futsal",
    description:
      "Tingkatkan kecepatan, teknik, dan strategi permainan futsalmu.",
    image:
      "https://d2ya09u1z2qlgr.cloudfront.net/public/storage/article/July2024/iwSThIxCK4cmnZLoLLLy.JPG",
  },
  {
    id: 5,
    name: "Karawitan",
    description:
      "Lestarikan budaya Jawa melalui alunan gamelan yang merdu dan menenangkan jiwa.",
    image:
      "https://pict.sindonews.net/dyn/850/pena/news/2020/07/13/700/99794/belum-banyak-diketahui-yuk-kenalan-dengan-sastra-karawitan-cby.jpeg",
  },
  {
    id: 6,
    name: "Robotik",
    description:
      "Rancang, bangun, dan program robot untuk memecahkan masalah di dunia nyata.",
    image:
      "https://images.pexels.com/photos/8566472/pexels-photo-8566472.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    id: 7,
    name: "Pramuka",
    description:
      "Bentuk karakter mandiri, disiplin, dan cinta alam melalui kegiatan kepramukaan.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzXMLV8JWO5i9MQeh-bqcnf3GxsmgpxW9g3g&s",
  },
  {
    id: 8,
    name: "PMR",
    description:
      "Belajar pertolongan pertama dan menjadi relawan kemanusiaan yang sigap.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPy_c19EMB1CXlfxoUVsqYtux7XphlZChnSg&s",
  },
  {
    id: 9,
    name: "Dance",
    description:
      "Ekspresikan diri melalui gerakan tari modern dan kontemporer yang energik.",
    image:
      "https://d26oc3sg82pgk3.cloudfront.net/files/media/edit/image/56545/article_full%403x.jpg",
  },
  {
    id: 10,
    name: "Paskibra",
    description:
      "Bentuk kedisiplinan, kepemimpinan, dan cinta tanah air yang mendalam.",
    image:
      "https://images.pexels.com/photos/18099195/pexels-photo-18099195/free-photo-of-paskibraka.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    id: 11,
    name: "Band",
    description:
      "Ekspresikan dirimu melalui musik dan tampil di berbagai acara sekolah.",
    image:
      "https://images.pexels.com/photos/167491/pexels-photo-167491.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    id: 12,
    name: "Tari Tradisional",
    description:
      "Kenali dan lestarikan kekayaan budaya Indonesia melalui seni tari daerah.",
    image:
      "https://sewamobilpadang.id/wp-content/uploads/2023/05/Tari-Tradisional-Sumatera-Barat.jpg",
  },
];

// As per user request for class selection
export const CLASSES: string[] = [
  "X AKL 1",
  "X AKL 2",
  "X MPLB 1",
  "X MPLB 2",
  "X MPLB 3",
  "X PM 1",
  "X PM 2",
  "X PM 3",
  "X PPLG",
  "XI AKL 1",
  "XI AKL 2",
  "XI MPLB 1",
  "XI MPLB 2",
  "XI MPLB 3",
  "XI PM 1",
  "XI PM 2",
  "XI PM 3",
  "XI PPLG",
  "XII AKL 1",
  "XII AKL 2",
  "XII MPLB 1",
  "XII MPLB 2",
  "XII MPLB 3",
  "XII PM 1",
  "XII PM 2",
  "XII PM 3",
  "XII PPLG",
];

// Placeholder data based on the user's image
export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 1,
    title: "Hasil Seleksi Ekstra Basket",
    description: "Diumumkan tanggal 20 September 2025.",
    sheetUrl:
      "https://docs.google.com/spreadsheets/d/1YEcl1vHjF31g13jqTuNpRiOUohDbORBRNx2omn4bFfc/edit?usp=sharing'",
    borderColor: "border-rose-500",
    icon: "M10 18a8 8 0 100-16 8 8 0 000 16zm-2-7a2 2 0 11-4 0 2 2 0 014 0zM14 6a2 2 0 11-4 0 2 2 0 014 0z",
  },
  {
    id: 2,
    title: "Audisi Paduan Suara",
    description: "Dilaksanakan tanggal 15 September 2025.",
    sheetUrl:
      "https://docs.google.com/spreadsheets/d/1ne0sIE-KTWN1FJg9ANOoBXA_bZmxxmKCXwt8T-Zoc7I/edit?usp=sharing'",
    borderColor: "border-emerald-500",
    icon: "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z",
  },
  {
    id: 3,
    title: "Seleksi Paskibra",
    description: "Pendaftaran dibuka hingga 25 September 2025.",
    sheetUrl:
      "https://docs.google.com/spreadsheets/d/1vUSQPmmiqEZRc6airOa7f86NcRy17BPTnv8m4LebBEo/edit?usp=sharing'",
    borderColor: "border-violet-500",
    icon: "M3 21v-2l7-4L17 4l2 2-10 13H3z",
  },
  {
    id: 4,
    title: "Ekstra Futsal",
    description: "Pendaftaran dibuka hingga 18 September 2025.",
    sheetUrl:
      "https://docs.google.com/spreadsheets/d/1-u_rCR5ZOiN4tkCPItrBxLdXL2zSOFHpp1FWMyq9YJM/edit?usp=sharing'",
    borderColor: "border-pink-500",
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15H9v-2h2v2zm0-4H9V7h2v6z",
  },
];
