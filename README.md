# Амарбаясгалант хийд — Bilingual Next.js + Mantine landing page

Энэ folder нь component-оор салгасан **Next.js + Mantine + TSX** landing page.

## Шинэ нэмэгдсэн зүйлс

- Header дээр **MN / EN** хэл солих switch нэмсэн
- Бүх section-ийн текст Монгол / Англи хэлээр солигдоно
- Header болон Footer дээр `public/images/amar/logo.png` logo ашигласан
- Header fixed болсон тул scroll хийхэд дагаж явна
- `IconTemple` алдааг бүрэн устгасан

## Ажиллуулах

```bash
npm install
npm run dev
```

Browser дээр:

```txt
http://localhost:3000
```

Build шалгах:

```bash
npm run build
```

## Гол файл

```txt
src/components/amarbayasgalant/data.ts
```

Энд Монгол / Англи бүх текст байгаа. Шинэ текст нэмэх бол `content.mn` болон `content.en` дотор адилхан засна.

## Файлын бүтэц

```txt
app/
  layout.tsx
  page.tsx
  providers.tsx
  globals.css

src/components/amarbayasgalant/
  AmarbayasgalantPage.tsx
  Header.tsx
  Hero.tsx
  FactStrip.tsx
  HistorySection.tsx
  VisitSection.tsx
  GallerySection.tsx
  InfoFaqSection.tsx
  ContactSection.tsx
  Footer.tsx
  FloatingSocial.tsx
  SectionHeader.tsx
  ThemeToggle.tsx
  data.ts

public/images/amar/
  logo.png
  hero.jpg
  aerial.jpg
  courtyard.jpg
  valley.jpg
  placeholder.jpg
```

## Existing project рүү хуулж ашиглах

```tsx
import { AmarbayasgalantPage } from "@/src/components/amarbayasgalant/AmarbayasgalantPage";

export default function HomePage() {
  return <AmarbayasgalantPage />;
}
```
