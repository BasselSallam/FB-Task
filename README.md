# Dynamic Form Builder

A modern, responsive Dynamic Form Builder built with **Angular 20** and **Tailwind CSS**. This application allows users to dynamically define form fields, validate data, and simulate API interactions.

## 🚀 Features

- **Dynamic Field Management**: Add or remove fields on the fly.
- **Smart Validation**: 
    - `String`: Character limit validation (max 100).
    - `Number`: Range validation (max 1000).
    - `Boolean`: Simple toggle/select.
- **Mock API Integration**: Simulates `POST` (Create) and `PUT` (Update) operations with a fake backend service.
- **Request Logging**: Real-time visualization of the JSON payload sent to the "server".
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop using Tailwind CSS.
- **Modern Angular**: High-performance rendering using Standalone Components and Signals.

## 🛠️ Tech Stack

- **Framework**: Angular 20.2.0
- **Styling**: Tailwind CSS (via CDN)
- **State Management**: Angular Signals
- **Forms**: Reactive Forms (FormArray)
- **Typography**: Inter (Google Fonts)

## 📂 Project Structure

```text
src/
├── app/
│   ├── components/
│   │   ├── builder/        # Main Form Builder container
│   │   ├── field-row/      # Individual dynamic field row component
│   │   ├── layout/         # Shared Header and Footer
│   │   └── request-log/    # API request tracking visualization
│   ├── models/             # TypeScript interfaces and types
│   ├── services/           # Mock API service for POST/PUT simulations
│   ├── app.component.ts    # Root component
│   ├── app.config.ts       # Provider configuration (Routing, Error Handlers)
│   └── app.routes.ts       # Application routing setup
├── assets/                 # Static assets
├── index.html              # Main HTML entry (Tailwind & Fonts included)
└── main.ts                 # Bootstrap logic
```

## 🏁 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (Project uses Angular 20, so Node 18+ is recommended)
- [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd dynamic-form
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Running Locally

1. **Start the development server**:
   ```bash
   npm start
   # OR
   ng serve
   ```

2. **Open your browser**:
   Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## 📝 Usage

1. Click **"+ Add Field"** to add a new row to the form.
2. Enter the **Field Name**, select a **Type**, and provide a **Value**.
3. Observe the validation errors if requirements aren't met (e.g., empty names, too many characters).
4. Click **"Save Configuration"** to trigger a mock API call.
5. Review the **API Request Log** on the right side to see the generated JSON structure.

## 📜 Development Scripts

- `npm start`: Runs the app in development mode.
- `npm run build`: Builds the app for production in the `dist/` directory.
- `npm test`: Executes unit tests via Karma.
- `ng generate component name`: Scaffolds a new component.
