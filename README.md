# Divine Jets — Private Aviation Website

A high-end private aviation landing page with scroll-driven canvas animations, smooth section transitions, and cinematic visual storytelling. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

---

## Preview

> Scroll-driven hero animation → About section → Fleet morph sequence → Specs → Advantages → Global reach → Footer

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 14.2 | App Router, SSR, routing |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3.4 | Utility-first styling |
| Framer Motion | 12 | Scroll animations, transitions |
| @studio-freight/lenis | 1.0 | Smooth scroll |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, Inter font, LenisProvider
│   ├── page.tsx            # Main page, loading overlay, booking modal
│   └── globals.css         # Design tokens, scrollbar reset
├── components/
│   ├── Navbar.tsx          # Fixed top nav with contact info
│   ├── HeroScroll.tsx      # 500vh scroll canvas animation (sequence-1)
│   ├── AboutSection.tsx    # Brand statement + 2x2 feature grid
│   ├── FleetMorph.tsx      # 450vh scroll canvas animation (sequence-2)
│   ├── FleetSpecs.tsx      # Aircraft specifications panel
│   ├── Advantages.tsx      # Stats + live clock (Asia/Kolkata)
│   ├── GlobalSection.tsx   # Rotating globe video + contact
│   ├── Footer.tsx          # Links, copyright
│   ├── StickyBookCta.tsx   # Sticky "Book the Flight" button
│   └── LenisProvider.tsx   # Smooth scroll RAF loop
└── hooks/
    └── useImageSequence.ts # Preloads all frames into memory
```

```
public/
├── sequence-1/             # 121 JPEG frames for hero scroll
│   ├── 0001.jpg
│   └── ... 0121.jpg
├── sequence-2/             # 121 JPEG frames for fleet morph
│   ├── 0001.jpg
│   └── ... 0121.jpg
└── globe-loop.mp4          # Rotating earth video
```

---

## Key Features

### Scroll-Driven Canvas Animations
Two full-page scroll sequences using `<canvas>` and `useImageSequence` hook:
- **HeroScroll** (500vh) — camera pushes forward through a private jet interior
- **FleetMorph** (450vh) — aircraft transitions from wireframe to photorealistic render

Each frame is preloaded into memory as `HTMLImageElement` and drawn cover-fill on scroll progress change.

### Smooth Scroll
`@studio-freight/lenis` is initialized in a `LenisProvider` component via `requestAnimationFrame`, wrapping the entire app for buttery smooth scrolling.

### Loading Overlay
A gated loading screen waits for sequence-1 (121 frames) to fully preload before revealing the site. Progress is reported via the `useImageSequence` hook and passed through an `onReady` callback.

### Seamless Section Transitions
- **Hero → About**: A scroll-driven gradient overlay fades the hero canvas into the About section's sky-blue (`#7fb3d3`)
- **About → FleetMorph**: The FleetMorph sticky background is set to `#e5eef5` (matching About's gradient end), and the canvas fades in from transparent — eliminating any visible seam

### Live Clock
The Advantages section displays a live clock in the `Asia/Kolkata` timezone, updated every second via `setInterval`.

### Booking Modal
A full-screen modal overlay triggered by the "Book the Flight" CTA, containing a contact/booking form.

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/your-username/divine-jets.git
cd divine-jets
npm install
```

### Add Assets

Place the following in the `/public` directory:

```
public/
├── sequence-1/   ← 121 JPEG frames named 0001.jpg to 0121.jpg
├── sequence-2/   ← 121 JPEG frames named 0001.jpg to 0121.jpg
└── globe-loop.mp4
```

> The image sequences are not included in this repository due to file size. You need to provide your own frames.

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

---

## How the Image Sequence Works

```ts
// hooks/useImageSequence.ts
// Preloads all N frames into an HTMLImageElement array
// Returns { images, loaded, progress }

const { images, loaded, progress } = useImageSequence('sequence-1', 121)
```

Frames are fetched as `/sequence-1/0001.jpg` through `/sequence-1/0121.jpg`. Once all images are loaded, scroll events drive the frame index:

```ts
const index = Math.min(Math.floor(scrollYProgress * (images.length - 1)), images.length - 1)
drawFrame(images[index])
```

Each frame is drawn cover-fill on the canvas:

```ts
const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight)
ctx.drawImage(img, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh)
```

---

## Contact Info

- **Phone**: +91 62059 78407
- **Email**: divyanshu.singh.1879@gmail.com
- **Location**: New Delhi, India

---

## License

Private project. All rights reserved.
