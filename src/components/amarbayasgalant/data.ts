import {
  IconClock,
  IconHeartHandshake,
  IconHistory,
  IconHome,
  IconInfoCircle,
  IconMap2,
  IconMapPin,
  IconMountain,
  IconRoute,
  IconSun,
} from "@tabler/icons-react";
import type { ComponentType } from "react";

export type Language = "mn" | "en";

export type NavItem = {
  label: string;
  id: string;
};

export type IconCard = {
  icon: ComponentType<{ size?: number | string }>;
  title: string;
  desc: string;
};

export type FactItem = {
  icon: ComponentType<{ size?: number | string }>;
  label: string;
  value: string;
};

export type QuickStat = {
  value: string;
  label: string;
};

export type HistoryItem = {
  year: string;
  title: string;
  desc: string;
};

export type GalleryItem = {
  src: string;
  title: string;
  desc: string;
};

export type InfoItem = {
  icon: ComponentType<{ size?: number | string }>;
  title: string;
  text: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

export type ContactItem = {
  icon: ComponentType<{ size?: number | string }>;
  title: string;
  text: string;
};

export type DonateProject = {
  title: string;
  desc: string;
};

export type DonateOtherWay = {
  title: string;
  text: string;
};

export type DonateModal = {
  title: string;
  selectedAmount: string;
  customAmountOption: string;
  customAmount: string;
  customAmountPlaceholder: string;
  firstName: string;
  firstNamePlaceholder: string;
  lastName: string;
  lastNamePlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  submit: string;
};

export type SiteContent = {
  languageLabel: string;
  siteName: string;
  siteSubtitle: string;
  drawerTitle: string;
  mapButton: string;
  facebookButton: string;
  phoneButton: string;
  logoAlt: string;
  footerTagline: string;
  navItems: NavItem[];
  hero: {
    badge: string;
    title: string;
    gradientTitle: string;
    description: string;
    primaryButton: string;
    secondaryButton: string;
  };
  facts: FactItem[];
  quickStats: QuickStat[];
  history: {
    badge: string;
    title: string;
    description: string;
    sourceButton: string;
    items: HistoryItem[];
  };
  visit: {
    badge: string;
    title: string;
    description: string;
    mapTitle: string;
    mapDescription: string;
    mapButton: string;
    cards: IconCard[];
  };
  gallerySection: {
    badge: string;
    title: string;
    moreButton: string;
    items: GalleryItem[];
  };
  infoFaq: {
    badge: string;
    title: string;
    description: string;
    infoItems: InfoItem[];
    faqItems: FaqItem[];
  };
  donate: {
    badge: string;
    title: string;
    description: string;
    noteTitle: string;
    note: string;
    makeDonationTitle: string;
    amountLabel: string;
    amounts: string[];
    mainButton: string;
    modal: DonateModal;
    projectBadge: string;
    projectTitle: string;
    projectDescription: string;
    projects: DonateProject[];
    otherWaysTitle: string;
    otherWaysDescription: string;
    otherWays: DonateOtherWay[];
  };
  contact: {
    badge: string;
    title: string;
    description: string;
    facebookButton: string;
    phoneButton: string;
    items: ContactItem[];
  };
};

export const content: Record<Language, SiteContent> = {
  mn: {
    languageLabel: "MN",
    siteName: "Амарбаясгалант",
    siteSubtitle: "хийд · Сэлэнгэ аймаг",
    drawerTitle: "Цэс",
    mapButton: "Зам харах",
    facebookButton: "Facebook хуудас",
    phoneButton: "99085577",
    logoAlt: "Амарбаясгалант хийд лого",
    footerTagline: "Түүх · Соёл · Аялал · Өв",
    navItems: [
      { label: "Нүүр", id: "home" },
      { label: "Түүх", id: "history" },
      { label: "Зочлох", id: "visit" },
      { label: "Зураг", id: "gallery" },
      { label: "Мэдээлэл", id: "info" },
      { label: "Хандив", id: "donate" },
      { label: "Холбоо", id: "contact" },
    ],
    hero: {
      badge: "Монголын түүхэн хийдийн өв",
      title: "Амар амгалангийн",
      gradientTitle: "гэгээн орон",
      description:
        "Бүрэнхаан уулын бэл, Ивэн голын хөндийд орших Амарбаясгалант хийд — түүх, уран барилга, байгаль, сүсэг бишрэлийн нэгдэл.",
      primaryButton: "Зочлох мэдээлэл",
      secondaryButton: "Зураг үзэх",
    },
    facts: [
      {
        icon: IconMapPin,
        label: "Байршил",
        value: "Сэлэнгэ аймаг, Баруунбүрэн сум",
      },
      {
        icon: IconHistory,
        label: "Үүсгэн байгуулагдсан",
        value: "1727 он",
      },
      {
        icon: IconHome,
        label: "Зориулалт",
        value: "Өндөр гэгээн Занабазарт зориулсан",
      },
      {
        icon: IconMountain,
        label: "Орчин",
        value: "Бүрэнхаан уул, Ивэн голын хөндий",
      },
    ],
    quickStats: [
      { value: "1727", label: "онд байгуулагдсан" },
      { value: "360км", label: "Улаанбаатараас ойролцоогоор" },
      { value: "Соёлын өв", label: "Монголын түүхэн дурсгал" },
      { value: "Сэлэнгэ", label: "аймгийн аяллын чиглэл" },
    ],
    history: {
      badge: "Түүх",
      title: "Занабазарын дурсгал, Монголын өв",
      description:
        "Амарбаясгалант бол зүгээр нэг аяллын газар биш — Монголын шашин, урлаг, уран барилга, түүхийн том дурсгал.",
      sourceButton: "Дэлгэрэнгүй эх сурвалж",
      items: [
        {
          year: "1727",
          title: "Бүтээн байгуулалт эхэлсэн",
          desc: "Өндөр гэгээн Занабазарт зориулсан хийдийн цогцолборын бүтээн байгуулалт эхэлсэн гэж тэмдэглэгддэг.",
        },
        {
          year: "1736",
          title: "Цогцолбор хэлбэрээ олсон",
          desc: "Гол сүм дуган, хашаа, тэнхлэгийн зохион байгуулалттай цогц хийдийн дүр төрх бүрэлдсэн.",
        },
        {
          year: "1937",
          title: "Хэлмэгдүүлэлтийн үе",
          desc: "Монголын олон хийдийн адил хүнд сорилт туулсан ч архитектурын чухал хэсгүүд хадгалагдан үлдсэн.",
        },
        {
          year: "1988+",
          title: "Сэргээн засварлалт",
          desc: "Соёлын өвийг хамгаалах, сэргээн засварлах ажил үе шаттайгаар хийгдэж эхэлсэн.",
        },
      ],
    },
    visit: {
      badge: "Зочлох мэдээлэл",
      title: "Аялал хийхээс өмнө мэдэх зүйлс",
      description:
        "Зам, цаг, зан үйл, анхаарах зүйлээ тодорхой бичвэл сайт Google хайлтаар орж ирсэн аялагчдад илүү хэрэгтэй болно.",
      mapTitle: "Газрын зураг дээрээс шууд харах",
      mapDescription:
        "Байршил, замын чиглэл, очих хугацааг Google Maps дээрээс шалгаарай.",
      mapButton: "Maps нээх",
      cards: [
        {
          icon: IconRoute,
          title: "Яаж очих вэ?",
          desc: "Улаанбаатараас Дархан–Эрдэнэт чиглэлээр явж, Баруунбүрэн сумын зүг сална. Google Maps ашиглах нь хамгийн найдвартай.",
        },
        {
          icon: IconClock,
          title: "Хэзээ очих вэ?",
          desc: "Зун, намрын эхэн үе ногоон хөндий, цэлмэг тэнгэртэй тул зураг авах, аялал хийхэд хамгийн тохиромжтой.",
        },
        {
          icon: IconInfoCircle,
          title: "Анхаарах зүйл",
          desc: "Хийдийн орчинд нам гүм байх, зан үйл болон мөргөлчдийн хувийн орон зайг хүндэтгэх хэрэгтэй.",
        },
      ],
    },
    gallerySection: {
      badge: "Зургийн сан",
      title: "Хийдийн төрх",
      moreButton: "Илүү зураг нэмэх",
      items: [
        {
          src: "/images/amar/hero.jpg",
          title: "Хийдийн ерөнхий төрх",
          desc: "Уул, тал, хийдийн уран барилгын зохицол.",
        },
        {
          src: "/images/amar/aerial.jpg",
          title: "Цогцолбор зохион байгуулалт",
          desc: "Тэнхлэгийн дагуу байрласан сүм дуганууд.",
        },
        {
          src: "/images/amar/courtyard.jpg",
          title: "Дотоод хашаа",
          desc: "Мөргөл, зан үйл, амгалан орчны мэдрэмж.",
        },
        {
          src: "/images/amar/valley.jpg",
          title: "Ивэн голын хөндий",
          desc: "Амарбаясгалантын байгалийн үнэ цэнэ.",
        },
      ],
    },
    infoFaq: {
      badge: "Мэдээлэл",
      title: "Сайт дээр заавал байх хэсгүүд",
      description:
        "Бодит, хэрэгтэй мэдээллээ гоё зурагтай, цэвэр бүтэцтэй харуулах нь хамгийн зөв.",
      infoItems: [
        {
          icon: IconHome,
          title: "Түүхэн үнэ цэнэ",
          text: "Монгол, Төвд, Хятад хэв маягийн уран барилгын нэгдэл бүхий ховор хийдийн цогцолбор.",
        },
        {
          icon: IconMap2,
          title: "Аялал жуулчлал",
          text: "Сэлэнгэ аймаг, Дархан, Эрдэнэт чиглэлийн аялалтай холбон үзэх боломжтой.",
        },
        {
          icon: IconHeartHandshake,
          title: "Соёлын өв",
          text: "Монголын шашин, урлаг, уран барилга, түүхийн дурсгалт орон зай.",
        },
      ],
      faqItems: [
        {
          q: "Хийд одоо үйл ажиллагаатай юу?",
          a: "Тийм. Гэхдээ хурал ном, тусгай арга хэмжээний цагийг очихоосоо өмнө албан ёсны Facebook хуудас эсвэл утсаар лавлах нь зөв.",
        },
        {
          q: "Зураг авах боломжтой юу?",
          a: "Гадна орчинд зураг авахад тохиромжтой. Харин дотоод сүм, шүтээн, зан үйлийн үед зөвшөөрөл авах хэрэгтэй.",
        },
        {
          q: "Сайт дээр хамгийн түрүүнд юу харагдах ёстой вэ?",
          a: "Түүх, зочлох заавар, зураг, газрын зураг, холбоо барих мэдээлэл хамгийн түрүүнд харагдах хэрэгтэй.",
        },
      ],
    },
    donate: {
      badge: "Хандив",
      title: "Амарбаясгалант хийдийн өвийг хамтдаа хамгаалъя",
      description:
        "Таны өргөсөн хандив хийдийн орчин, сэргээн засварлалт, өдөр тутмын үйл ажиллагаа, зочдын тав тух, соёлын өвийг хадгалах ажилд дэмжлэг болно.",
      noteTitle: "Хандив бол сэтгэлийн өглөг",
      note: "Бага, их гэж ялгалгүй аливаа өглөг нь буян, өв соёлоо үргэлжлүүлэх нэгэн хэлбэр юм. Хандивын мэдээллийг очихоосоо өмнө албан ёсны сувгаар лавлана уу.",
      makeDonationTitle: "Хандив өргөх",
      amountLabel: "Санал болгох дүн",
      amounts: [
        "₮20,000",
        "₮50,000",
        "₮100,000",
        "₮250,000",
        "₮500,000",
        "Бусад",
      ],
      mainButton: "Хандивын мэдээлэл лавлах",
      modal: {
        title: "Хандивын мэдээлэл",
        selectedAmount: "Сонгосон дүн:",
        customAmountOption: "Бусад",
        customAmount: "Өргөх дүн",
        customAmountPlaceholder: "Жишээ: ₮30,000",
        firstName: "Нэр",
        firstNamePlaceholder: "Нэрээ оруулна уу",
        lastName: "Овог",
        lastNamePlaceholder: "Овгоо оруулна уу",
        phone: "Утасны дугаар",
        phonePlaceholder: "Жишээ: 99112233",
        email: "Имэйл",
        emailPlaceholder: "example@mail.com",
        submit: "Илгээх",
      },
      projectBadge: "Төсөл дэмжих",
      projectTitle: "Таны хандив дараах ажилд зориулагдана",
      projectDescription:
        "Хандивын хэсгийг зөвхөн мөнгө авах талбар биш, хийдийн хэрэгцээ, зорилгыг ойлгуулах storytelling хэсэг болгож хийвэл илүү итгэл төрүүлнэ.",
      projects: [
        {
          title: "Сэргээн засварлалт",
          desc: "Сүм дуган, хашаа, уламжлалт хийц, модон эдлэл болон орчны хадгалалт хамгаалалтад дэмжлэг үзүүлэх.",
        },
        {
          title: "Хийдийн өдөр тутмын үйл ажиллагаа",
          desc: "Цэвэрлэгээ, гэрэлтүүлэг, халаалт, хамгаалалт болон зочин хүлээн авах үндсэн зардлуудад нэмэр болох.",
        },
        {
          title: "Зочин, мөргөлчдийн орчин",
          desc: "Аялагч, мөргөлчдөд зориулсан мэдээлэл, тэмдэглэгээ, тайлбар самбар, амрах орчныг сайжруулах.",
        },
      ],
      otherWaysTitle: "Өөрөөр дэмжих боломж",
      otherWaysDescription:
        "Санхүүгийн хандив өгөхөөс гадна цаг зав, эд материал, сайн дурын тусламжаар хийдийн үйл ажиллагааг дэмжиж болно.",
      otherWays: [
        {
          title: "Сайн дурын тусламж",
          text: "Цэвэрлэгээ, орчны тохижилт, арга хэмжээний үеийн зохион байгуулалтад туслах.",
        },
        {
          title: "Эд материалын дэмжлэг",
          text: "Шаардлагатай үед хүнс, цэвэрлэгээний хэрэгсэл, тохижилтын материал зэргээр дэмжих.",
        },
        {
          title: "Мэдээлэл түгээх",
          text: "Хийдийн түүх, соёлын үнэ цэнийг олон нийтэд зөвөөр түгээхэд хувь нэмэр оруулах.",
        },
      ],
    },
    contact: {
      badge: "Холбоо барих",
      title: "Аяллаа төлөвлөж, мэдээллээ баталгаажуулаарай",
      description:
        "Хурал ном, тусгай арга хэмжээ, очих цаг, зураг авах зөвшөөрөл зэрэг мэдээллийг очихоосоо өмнө албан ёсны сувгаар лавлахыг зөвлөж байна.",
      facebookButton: "Facebook",
      phoneButton: "99085577",
      items: [
        {
          icon: IconHome,
          title: "Амарбаясгалант хийд",
          text: "Баруунбүрэн сум, Сэлэнгэ аймаг",
        },
        {
          icon: IconMapPin,
          title: "Байршил",
          text: "Бүрэнхаан уулын бэл, Ивэн голын хөндий",
        },
        {
          icon: IconSun,
          title: "Хүндэтгэлтэй зочлох",
          text: "Нам гүм, цэвэр орчин, зан үйлийг хүндэтгэх",
        },
      ],
    },
  },
  en: {
    languageLabel: "EN",
    siteName: "Amarbayasgalant",
    siteSubtitle: "Monastery · Selenge Province",
    drawerTitle: "Menu",
    mapButton: "View route",
    facebookButton: "Facebook page",
    phoneButton: "99085577",
    logoAlt: "Amarbayasgalant Monastery logo",
    footerTagline: "History · Culture · Travel · Heritage",
    navItems: [
      { label: "Home", id: "home" },
      { label: "History", id: "history" },
      { label: "Visit", id: "visit" },
      { label: "Gallery", id: "gallery" },
      { label: "Info", id: "info" },
      { label: "Donate", id: "donate" },
      { label: "Contact", id: "contact" },
    ],
    hero: {
      badge: "Historic Buddhist heritage of Mongolia",
      title: "A sacred place of",
      gradientTitle: "peace and light",
      description:
        "Amarbayasgalant Monastery rests in the Iven River valley at the foot of Mount Burenkhaan — a harmony of history, sacred architecture, nature, and devotion.",
      primaryButton: "Plan your visit",
      secondaryButton: "View gallery",
    },
    facts: [
      {
        icon: IconMapPin,
        label: "Location",
        value: "Baruunburen soum, Selenge Province",
      },
      {
        icon: IconHistory,
        label: "Founded",
        value: "1727",
      },
      {
        icon: IconHome,
        label: "Dedicated to",
        value: "Undur Gegeen Zanabazar",
      },
      {
        icon: IconMountain,
        label: "Setting",
        value: "Mount Burenkhaan and Iven River valley",
      },
    ],
    quickStats: [
      { value: "1727", label: "year of foundation" },
      { value: "360 km", label: "approximately from Ulaanbaatar" },
      { value: "Heritage", label: "historic cultural landmark" },
      { value: "Selenge", label: "northern Mongolia travel route" },
    ],
    history: {
      badge: "History",
      title: "A memorial to Zanabazar and Mongolian heritage",
      description:
        "Amarbayasgalant is more than a travel destination — it is one of Mongolia’s major landmarks of Buddhism, art, architecture, and history.",
      sourceButton: "Read more",
      items: [
        {
          year: "1727",
          title: "Construction began",
          desc: "The monastery complex is recorded as having been built in honor of Undur Gegeen Zanabazar.",
        },
        {
          year: "1736",
          title: "The complex took shape",
          desc: "The main temples, walls, and axial layout formed the recognizable monastery ensemble.",
        },
        {
          year: "1937",
          title: "Years of repression",
          desc: "Like many monasteries in Mongolia, Amarbayasgalant endured severe hardship, while important architectural elements survived.",
        },
        {
          year: "1988+",
          title: "Restoration work",
          desc: "Preservation and restoration of the cultural heritage site began in stages.",
        },
      ],
    },
    visit: {
      badge: "Visitor information",
      title: "What to know before you travel",
      description:
        "Clear details about the route, best season, etiquette, and visitor guidance make the site more useful for travelers coming from search engines.",
      mapTitle: "Open the location on the map",
      mapDescription:
        "Check the route, distance, and estimated travel time directly on Google Maps.",
      mapButton: "Open Maps",
      cards: [
        {
          icon: IconRoute,
          title: "How to get there",
          desc: "Travel from Ulaanbaatar via the Darkhan–Erdenet road, then turn toward Baruunburen soum. Google Maps is recommended for route checking.",
        },
        {
          icon: IconClock,
          title: "Best time to visit",
          desc: "Summer and early autumn are ideal for green valleys, clearer skies, photography, and comfortable travel.",
        },
        {
          icon: IconInfoCircle,
          title: "Visitor etiquette",
          desc: "Keep the monastery area quiet, respect rituals, and be mindful of the personal space of worshippers and monks.",
        },
      ],
    },
    gallerySection: {
      badge: "Gallery",
      title: "Views of the monastery",
      moreButton: "Add more photos",
      items: [
        {
          src: "/images/amar/hero.jpg",
          title: "Main monastery view",
          desc: "The harmony of mountains, steppe, and sacred architecture.",
        },
        {
          src: "/images/amar/aerial.jpg",
          title: "Complex layout",
          desc: "Temples arranged along a central axis.",
        },
        {
          src: "/images/amar/courtyard.jpg",
          title: "Inner courtyard",
          desc: "A peaceful setting for prayer and ritual.",
        },
        {
          src: "/images/amar/valley.jpg",
          title: "Iven River valley",
          desc: "The natural landscape surrounding Amarbayasgalant.",
        },
      ],
    },
    infoFaq: {
      badge: "Information",
      title: "Essential sections for the website",
      description:
        "The strongest version of the site is not overloaded; it presents real, useful information with strong imagery and a clean structure.",
      infoItems: [
        {
          icon: IconHome,
          title: "Historic value",
          text: "A rare monastery complex blending Mongolian, Tibetan, and Chinese architectural influences.",
        },
        {
          icon: IconMap2,
          title: "Travel route",
          text: "Can be combined with Selenge, Darkhan, and Erdenet travel itineraries.",
        },
        {
          icon: IconHeartHandshake,
          title: "Cultural heritage",
          text: "A sacred space connected to Mongolian Buddhism, art, architecture, and history.",
        },
      ],
      faqItems: [
        {
          q: "Is the monastery active today?",
          a: "Yes. However, it is best to confirm schedules for ceremonies or special events through the official Facebook page or by phone before visiting.",
        },
        {
          q: "Can visitors take photos?",
          a: "Outdoor photography is generally suitable. For interior spaces, sacred objects, or rituals, visitors should ask for permission.",
        },
        {
          q: "What should appear first on the website?",
          a: "History, visitor guidance, photos, map directions, and contact information should be visible early and clearly.",
        },
      ],
    },
    donate: {
      badge: "Donate",
      title: "Help preserve the heritage of Amarbayasgalant Monastery",
      description:
        "Your offering supports the monastery’s environment, restoration needs, daily operations, visitor care, and the continued preservation of this cultural heritage site.",
      noteTitle: "Giving as an act of respect",
      note: "Every contribution, large or small, helps sustain a sacred place and its living heritage. Please confirm donation details through official channels before making a contribution.",
      makeDonationTitle: "Make a donation",
      amountLabel: "Suggested amounts",
      amounts: [
        "₮20,000",
        "₮50,000",
        "₮100,000",
        "₮250,000",
        "₮500,000",
        "Other",
      ],
      mainButton: "Ask for donation details",
      modal: {
        title: "Donation information",
        selectedAmount: "Selected amount:",
        customAmountOption: "Other",
        customAmount: "Donation amount",
        customAmountPlaceholder: "Example: ₮30,000",
        firstName: "First name",
        firstNamePlaceholder: "Enter your first name",
        lastName: "Last name",
        lastNamePlaceholder: "Enter your last name",
        phone: "Phone number",
        phonePlaceholder: "Example: 99112233",
        email: "Email",
        emailPlaceholder: "example@mail.com",
        submit: "Submit",
      },
      projectBadge: "Support a project",
      projectTitle: "Your donation can support these needs",
      projectDescription:
        "The donation section should not only collect money; it should explain the monastery’s needs and build trust through clear storytelling.",
      projects: [
        {
          title: "Restoration and preservation",
          desc: "Support the care of temples, walls, traditional details, wooden structures, and the surrounding heritage environment.",
        },
        {
          title: "Daily monastery operations",
          desc: "Help with cleaning, lighting, heating, protection, and the basic costs of receiving visitors respectfully.",
        },
        {
          title: "Visitor and pilgrim experience",
          desc: "Improve signage, information boards, resting areas, and guidance for travelers and worshippers.",
        },
      ],
      otherWaysTitle: "Other ways to give",
      otherWaysDescription:
        "Beyond financial offerings, visitors can support the monastery through time, materials, volunteer help, and respectful awareness.",
      otherWays: [
        {
          title: "Volunteer help",
          text: "Assist with cleaning, site care, or event organization when support is needed.",
        },
        {
          title: "Material support",
          text: "Offer food, cleaning supplies, maintenance materials, or other useful items when appropriate.",
        },
        {
          title: "Share the heritage",
          text: "Help spread accurate and respectful information about the monastery’s history and cultural value.",
        },
      ],
    },
    contact: {
      badge: "Contact",
      title: "Plan your trip and confirm details before visiting",
      description:
        "Before traveling, confirm ceremony schedules, special events, visiting hours, and photography permissions through official channels.",
      facebookButton: "Facebook",
      phoneButton: "99085577",
      items: [
        {
          icon: IconHome,
          title: "Amarbayasgalant Monastery",
          text: "Baruunburen soum, Selenge Province",
        },
        {
          icon: IconMapPin,
          title: "Location",
          text: "At the foot of Mount Burenkhaan, Iven River valley",
        },
        {
          icon: IconSun,
          title: "Respectful visit",
          text: "Keep the area quiet, clean, and respectful of rituals",
        },
      ],
    },
  },
};
