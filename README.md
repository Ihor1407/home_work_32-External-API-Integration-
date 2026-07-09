📋 Project Features & Technical Requirements

The application successfully implements the following core requirements:

- **External API Integration:** Seamless asynchronous communication with the **OMDb API** using `fetch` and `async/await` syntax to retrieve up-to-date movie data.
- **"LiveSearch" Functionality:** Real-time movie searching via the `input` event listener. Results update instantly as the user types, eliminating the need to click a "Search" button.
- **Request Optimization (Debounce):** Integrated a debounce mechanism (`setTimeout`) to prevent server spamming and preserve API rate limits by delaying the request until the user pauses typing (500ms).
- **Responsive & Interactive UI:**
  - Built a modern, dark-themed user interface using **Tailwind CSS**.
  - Implemented a flexible **CSS Grid** layout that seamlessly adapts to all screen sizes (from mobile phones to desktop monitors).
  - Added smooth hover effects (card lifting, scaling, borders, and text highlighting) to significantly enhance the user experience (UX).
- **Error & Exception Handling:**
  - Guarded against short queries by initiating search only when 3 or more characters are entered.
  - Designed visual state indicators: a dynamic loading state (`Loading...`), a custom "No results found" card for empty API responses, and an intuitive network error container inside the `catch` block for connectivity issues.

//---------------------------------------------------------------------------------
📋 Функціонал та технічні вимоги проєкту

У додатку успішно реалізовано наступні вимоги:

- **Інтеграція з зовнішнім API:** Повноцінна асинхронна взаємодія з **OMDb API** за допомогою методів `fetch` та синтаксису `async/await` для отримання актуальних даних про фільми.
- **Функціонал "LiveSearch":** Реалізовано пошук фільмів у реальному часі за допомогою події `input`. Користувач отримує результати миттєво під час введення тексту без потреби натискати кнопку пошуку.
- **Оптимізація запитів (Debounce):** Додано механізм затримки запитів (`setTimeout`), що запобігає спаму сервера та зберігає ліміти API, відправляючи запит лише після паузи користувача у введенні (500 мс).
- **Адаптивний та інтерактивний інтерфейс:**
  - Використано **Tailwind CSS** для створення сучасного UI з темною темою.
  - Реалізовано гнучку сітку (**Grid**), яка адаптується під будь-які екрани (від мобільних телефонів до моніторів).
  - Додано плавні hover-ефекти (збільшення, підняття картки, підсвічування тексту та рамок) для покращення досвіду користувача (UX).
- **Обробка помилок та винятків:** \* Додано захист від коротких запитів (пошук починається від 3-х символів).
  - Реалізовано візуальні блоки-інформатори для користувача: динамічний статус завантаження (`Loading...`), кастомне вікно помилки «Нічого не знайдено» (якщо фільм відсутній в базі) та попередження про проблеми з мережею у блоці `catch`.
