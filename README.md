# Public Tools Collection

**Free, open-source utilities serving students and professionals across LATAM and beyond.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Built with React](https://img.shields.io/badge/Built%20with-React-61dafb)](https://reactjs.org/)
[![PWA](https://img.shields.io/badge/PWA-Enabled-blueviolet)](https://web.dev/progressive-web-apps/)

## Overview

This repository contains the core components and utilities powering three public tool platforms:

- **[AcademicGround.com](https://academicground.com)** - 15+ academic tools for LATAM students (GPA calculators, citation generators, study planners)
- **[FitnessProGuide.com](https://fittnessproguide.com)** - 35+ fitness calculators and planning tools
- **[WhatsUK.com](https://whatsuk.com)** - UK-focused utility tools and calculators

### Mission

Provide free, privacy-first alternatives to subscription-based tools for underserved communities. Students in developing markets shouldn't need to pay premium subscriptions for basic academic calculators.

## What's Inside

This repository showcases reusable components and utilities built across these platforms:

```
src/
├── calculators/          # Calculation engines
│   ├── gpa-calculator.js
│   ├── bmi-calculator.js
│   └── date-calculator.js
├── components/           # React components
│   ├── ToolCard.jsx
│   ├── ResultDisplay.jsx
│   └── InputForm.jsx
├── utils/               # Shared utilities
│   ├── validation.js
│   ├── formatting.js
│   └── storage.js
└── hooks/               # Custom React hooks
    ├── useLocalStorage.js
    └── useCalculator.js
```

## Tech Stack

- **Frontend:** React 18, TailwindCSS
- **Build:** Vite
- **Deployment:** Lovable (formerly GPT Engineer)
- **Architecture:** Progressive Web App (PWA)
- **Data:** Client-side only, no servers, privacy-first

## Live Tools

### Academic Tools (Spanish/Portuguese)

1. **Calculadora de Promedio** - GPA calculator supporting multiple grading systems
2. **Generador de Citas** - Citation generator (APA, MLA, Chicago)
3. **Planificador de Estudio** - Study schedule planner
4. **Conversor de Unidades** - Academic unit conversions
5. **Calculadora de Notas** - Grade calculator with weighted assignments

### Fitness Tools

1. **BMI Calculator** - Body Mass Index with health ranges
2. **Calorie Counter** - TDEE and macro calculator
3. **Workout Planner** - Customizable routine generator
4. **Body Fat Calculator** - Multiple measurement methods
5. **One Rep Max Calculator** - Strength training calculator

## Why Open Source This?

These tools serve thousands of users monthly, many from communities where $10/month subscriptions aren't affordable. By open sourcing the core components:

1. **Help other developers** build similar free tools
2. **Reduce barriers** for student developers learning React
3. **Share best practices** for building privacy-first PWAs
4. **Enable contributions** from the community

## Usage Example

```javascript
import { calculateGPA } from './calculators/gpa-calculator';

const grades = [
  { credits: 3, grade: 85 },
  { credits: 4, grade: 92 },
  { credits: 3, grade: 78 }
];

const gpa = calculateGPA(grades, 'percentage'); // 84.5
```

## Project Status

🟢 **Active Development** - These tools are live and actively maintained. New tools and features are added regularly based on user needs.

**Current Focus:**
- Adding AI-powered features (study recommendations, personalized fitness plans)
- Expanding multilingual support (Spanish, Portuguese, French)
- Improving accessibility (WCAG 2.1 AA compliance)
- Mobile-first performance optimizations

## Roadmap

### Q2 2026
- [ ] AI-powered study plan generator
- [ ] Multilingual support expansion
- [ ] Offline-first PWA capabilities
- [ ] Component library extraction

### Q3 2026
- [ ] Mobile app versions (React Native)
- [ ] API for tool integrations
- [ ] Community contribution framework
- [ ] Documentation site

## Contributing

While this repository primarily serves as a reference implementation, contributions are welcome:

1. **Bug Reports:** Open an issue with detailed reproduction steps
2. **Feature Ideas:** Discuss in issues before building
3. **Code Quality:** Submit PRs with tests and documentation
4. **Translations:** Help expand language support

## Architecture Philosophy

### Privacy-First
- **No tracking:** No analytics, no cookies, no user accounts
- **Client-side only:** All calculations happen in the browser
- **No data collection:** We never see what users calculate
- **Local storage only:** User preferences stored locally

### Performance
- **Code splitting:** Load only what's needed
- **Lazy loading:** Tools load on demand
- **PWA caching:** Work offline after first visit
- **Optimized bundles:** Sub-100kb initial load

### Accessibility
- **Keyboard navigation:** Full keyboard support
- **Screen readers:** ARIA labels and semantic HTML
- **Color contrast:** WCAG AA compliant
- **Responsive:** Mobile-first design

## Tech Learnings

Building these tools taught valuable lessons:

1. **Progressive enhancement:** Start with working HTML forms, enhance with JS
2. **Local-first:** Don't add a backend until absolutely necessary
3. **Tool discoverability:** SEO matters for free tools
4. **Multilingual from day one:** Easier than retrofitting
5. **User testing:** Students have different needs than developers

## License

MIT License - see LICENSE file for details.

Free for personal and commercial use. Attribution appreciated but not required.

## Author

**M. Nouman** - Final year CS student, Pakistan  
Building free tools for students who need them most.

- Portfolio: [noumanasghar.com](https://noumanasghar.com)
- Email: nouman.webpro@gmail.com

## Acknowledgments

- LATAM student community for feedback and feature requests
- Open source community for inspiration and tools
- All the students who use these tools daily

---

**Built with ❤️ for students everywhere. Free forever.**
