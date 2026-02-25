# 🪟 Interactive Dynamic Modal System

**[🌐 Live Demo](https://www.google.com/search?q=https://gausha606.github.io/popupmodal.github.io/)**

## Ek robust aur accessible popup system jo "Layered Architecture" aur "Event Propagation Control" par based hai. Ye system smooth transitions aur multiple exit-intent triggers support karta hai.

## 🚀 Key Engineering Features

* **Multi-Trigger Exit Logic:** Modal ko band karne ke 4 professional tarike implemented hain: Close button, Action button, Overlay click (outside area), aur Escape key detection.
* **Layered Event Handling:** Event delegation ka use karke `.modal-overlay` aur content ke beech ka farq maintain kiya gaya hai, taaki main content par click karne se modal band na ho.
* **Accessible UX:** `keydown` event listener ka use karke accessibility ensure ki gayi hai, jisse power-users sirf keyboard se interface control kar sakein.
* **Smooth Animation Sequence:** CSS Transitions (`opacity`) aur Transformations (`scale`) ke coordination se ek "Zoom-in" effect create kiya gaya hai.

## 🛠️ Tech Stack

| Technology | Use Case |
| --- | --- |
| **HTML5** | Semantic structure aur nested modal-overlay architecture. |
| **CSS3** | Glassmorphism, Fixed positioning, aur Scale animations. |
| **JavaScript** | DOM manipulation, Keyboard event handling, aur Class toggling. |

## 🧠 Logical Flow

Project ka core logic in 3 pillars par tika hai:

1. **State Management:** `active` class ko toggle karke visibility aur opacity ko control kiya jata hai.
2. **Event Filtering:** `e.target.classList.contains` ka use karke sirf specific regions (outside the box) ko hi trigger banaya gaya hai.
3. **Global Listeners:** `document` level par keyboard listener lagaya gaya hai taaki user kahin bhi ho, `Escape` key kaam kare.

## 📦 Installation & Setup

1. Repository Clone karein:

```bash
git clone https://github.com/Gausha606/popupmodal.github.io.git

```

2. Project Folder mein jayein:

```bash
cd popupmodal

```

3. Run karein:
`index.html` file ko browser mein open karein (Live Server recommended).

---

## 📁 Project Structure

```text
├── index.html          # Semantic structure & Modal layers
├── style.css           # Transition sequences & Center-alignment logic
├── script.js           # Event listeners & Close logic implementation
└── README.md           # Documentation

```

## 📸 Interface Preview
![Closed PopUp UI](assets/image.png)
![Opened PopUp UI](assets/image-1.png)



