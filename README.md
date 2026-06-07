💱 Real-Time Currency Converter
A lightweight, asynchronous front-end web application that delivers real-time currency conversion rates. The application dynamically Populates global currency options, updates corresponding country flags upon user selection, and fetches live accurate exchange data from a third-party financial API.

🚀 Features
Live Exchange Rates: Integrates with the ExchangeRate-API to pull up-to-date conversion metrics across international currencies.

Dynamic UI Dropdowns: Automatically populates currency options using a localized country dataset (countryList).

Context-Aware Flag Rendering: Synchronizes with FlagsAPI to dynamically update visual nation flags whenever a user changes the target or source currency.

Data Validation: Sanitizes user inputs gracefully, automatically defaulting empty or negative values to a baseline of 1.

Asynchronous Processing: Utilizes modern JavaScript async/await syntax to fetch API data seamlessly without blocking the main user interface thread.

🛠️ Tech Stack
Markup: HTML5

Styling: CSS3

Logic Engine: Vanilla JavaScript (ES6+)

Data Feeds: * ExchangeRate-API (Live Financial Metrics)

FlagsAPI (Visual assets)
