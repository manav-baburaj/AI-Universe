# AI Universe 🤖
### Final Semester Web Development Project

A curated, interactive directory of 50+ AI tools organised by category — with live search, pricing filters, and detailed tool modals.

---

## 📁 Project Structure

```
ai-universe/
│
├── index.html          ← Main HTML page (structure & layout)
│
├── css/
│   └── style.css       ← All styles (variables, layout, cards, modal, animations)
│
├── js/
│   ├── data.js         ← All 50 AI tool entries (data layer)
│   └── app.js          ← App logic (render, filter, search, modal)
│
├── assets/             ← (Reserved for images or icons if added later)
│
└── README.md           ← This file
```

---

## 🚀 How to Run

No installation or server needed. Just open the file:

```
Double-click index.html  →  Opens in your browser
```

Or drag `index.html` into any modern browser (Chrome, Firefox, Edge, Safari).

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔍 Live Search | Filters tools in real time by name, category, tags, or description |
| 💰 Pricing Filter | Filter by Free, Freemium, or Paid |
| 🪟 Tool Modals | Click any card to see full details, features, pricing, and a direct link |
| 🏷️ Badges | Color-coded Free / Freemium / Paid + "New" badges |
| 📱 Responsive | Works on desktop, tablet, and mobile |
| 🌙 Dark Theme | Elegant dark UI with animated background effects |

---

## 🗂️ Categories Covered

1. Conversational AI
2. Image Generation
3. Code & Development
4. Writing & Content
5. Audio & Music
6. Video Generation
7. Productivity & Automation
8. Research & Knowledge
9. Design & Creativity
10. Business & Analytics

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and semantic markup |
| CSS3 | Styling, animations, CSS variables, grid layout |
| Vanilla JavaScript | Rendering, filtering, search, modal logic |
| Google Fonts | Clash Display, Syne, Inter typefaces |

> No frameworks, no build tools, no dependencies — pure HTML/CSS/JS.

---

## 📦 How to Add a New AI Tool

Open `js/data.js` and add a new object to the `AI_DATA` array:

```js
{
  id: 51,                          // unique number
  name: "My New AI",               // display name
  emoji: "🤖",                     // icon for the card
  category: "Conversational AI",  // must match an existing category
  catColor: "#6366F1",             // hex color for category icon
  pricing: "freemium",            // "free" | "freemium" | "paid"
  price: "Free / $10/mo",         // shown in the modal
  plan: "Freemium",               // short label
  desc: "One-sentence description of the tool.",
  tags: ["Tag1", "Tag2", "Tag3"],
  rating: 4.5,
  reviews: "100K",
  features: ["Feature 1", "Feature 2", "Feature 3"],
  url: "https://example.com",
  isNew: true                     // shows a "New" badge
}
```

---

## 📌 Project Notes

- All AI tools and their logos/names are property of their respective owners.
- This project is built for **educational purposes** as a final semester submission.
- Ratings and review counts are approximate/illustrative figures.

---

*Built with ❤️ as a Final Semester Project — 2025*
