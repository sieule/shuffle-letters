# Shuffle Letters

A simple, interactive web tool that shuffles the letters of any word you enter and lets you copy a random line from the results.

## 🚀 Live Demo

Check out the live demo: [https://sieu.io.vn/github/shuffle-letters](https://sieu.io.vn/github/shuffle-letters)

## ✨ Features

- **Shuffle Letters** – Enter any word or phrase and shuffle its letters with a single click
- **Random Line Copy** – Copy a randomly selected line from the shuffled output
- **Clean Interface** – Minimal, user‑friendly design with a dark color scheme
- **Responsive** – Works on both desktop and mobile devices
- **Multi-language Support (VI/EN/JA):** Fully localized in Vietnamese, English, and Japanese with instant, reload-free switching, persistent user preferences (`localStorage`), and embedded translation dictionaries for maximum performance.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)

## 📁 Project Structure

```
shuffle-letters/
├── index.html        # Main HTML file
├── style.css         # Stylesheet
├── script.js         # JavaScript functionality
└── README.md         # Project documentation
```


## 🔧 Installation & Usage

1. **Clone the repository**
   ```bash
   git clone https://github.com/lemasieu/shuffle-letters.git
   ```
2. **Navigate to the project folder**
   ```bash
   cd shuffle-letters
   ```
3. **Open the application**

- Simply open `index.html` in your web browser
- Or use a local development server (e.g., Live Server in VS Code)

## 📝 How It Works

1. **Enter a word** – Type any word or phrase into the input field
2. **Click "Trộn" (Shuffle)** – The letters are randomly rearranged
3. **View the result** – The shuffled output appears in the text area below
4. **Copy a random line** – Click the "Sao chép dòng ngẫu nhiên" (Copy Random Line) button to copy one randomly chosen line from the output

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request or open an Issue.
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### 🛠️ For Developers (How to add/edit translations)
To add a new language or modify existing text:
1. Open the `script.js` file.
2. Locate the `DEFAULT_TRANSLATIONS` object.
3. Add a new language key (e.g., `fr` for French) and provide the translations for all keys. 
   *Example:*
   ```javascript
   const DEFAULT_TRANSLATIONS = {
     vi: { /* ... */ },
     en: { /* ... */ },
     ja: { /* ... */ },
     // Add new language here:
     fr: {
       page_title: "...",
       // ... other keys
     }
   };
   ```

## 📄 License
This project is open-source and available under the MIT License.
