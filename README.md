# WealthAI Advisor

WealthAI Advisor is an intelligent, AI-powered financial planning application designed to provide users with personalized investment recommendations. It leverages a multi-agent system where specialized AI agents collaborate to analyze user profiles, assess risk, generate investment strategies, and provide clear, actionable insights.

## Key Features

- **Multi-Agent AI System**: A sophisticated backend where different AI agents handle specific tasks like risk assessment, asset allocation, and explanation generation, ensuring a robust and well-reasoned financial plan.
- **Personalized Onboarding**: A step-by-step questionnaire to gather crucial user information, including financial goals, risk appetite, and current portfolio details.
- **Dynamic Investment Plans**: Generates a tailored investment portfolio with specific scheme recommendations, allocation percentages, and expected returns.
- **Risk vs. Return Analysis**: Visualizes the recommended portfolio, plotting each asset on a Risk vs. Return scatter chart.
- **Tax Optimization**: Provides AI-generated strategies to optimize tax liabilities based on the user's profile and recommended investments.
- **Portfolio Improvement Suggestions**: The "Improve" tab offers tactical advice on portfolio adjustments based on the latest financial news and market updates.
- **Estate & Retirement Planning**: The "Plan" tab includes dedicated planners for both long-term retirement and estate planning, driven by AI.
- **Interactive Chat**: Users can chat with an AI advisor to ask questions about their generated investment plan.

## Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **AI/Generative AI**: [Firebase Genkit](https://firebase.google.com/docs/genkit) with Google's Gemini models.
- **UI**: [React](https://react.dev/), [ShadCN UI](https://ui.shadcn.com/), and [Tailwind CSS](https://tailwindcss.com/).
- **Charts/Visualizations**: [Recharts](https://recharts.org/).
- **Forms**: [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) for validation.

## Project Structure

```
.
├── src
│   ├── ai
│   │   ├── flows/         # Contains all Genkit AI agent flows.
│   │   └── genkit.ts      # Genkit initialization and configuration.
│   ├── app
│   │   ├── dashboard/     # Main application dashboard page.
│   │   ├── layout.tsx     # Root layout for the application.
│   │   └── page.tsx       # The initial login page.
│   ├── components
│   │   ├── ui/            # Reusable ShadCN UI components.
│   │   ├── *.tsx          # Application-specific React components for different steps and views.
│   ├── hooks/             # Custom React hooks.
│   ├── lib
│   │   ├── actions.ts     # Server Actions that orchestrate AI agents and data fetching.
│   │   ├── types.ts       # Zod schemas and TypeScript types for the application.
│   │   └── utils.ts       # Utility functions.
├── package.json           # Project dependencies and scripts.
└── tailwind.config.ts     # Tailwind CSS configuration.
```

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Running the Development Server

1.  **Install Dependencies**:
    Open a terminal and run the following command to install the necessary packages:
    ```bash
    npm install
    ```

2.  **Set Up Environment Variables**:
    You will need to provide an API key for the generative AI service. Create a `.env` file in the root of the project and add your API key:
    ```
    GEMINI_API_KEY=your_api_key_here
    ```

3.  **Run the App**:
    Once the dependencies are installed and the environment variables are set, start the development server:
    ```bash
    npm run dev
    ```
    This will start the application on `http://localhost:9002`.

4.  **Run the Genkit Inspector (Optional)**:
    To inspect, test, and monitor your AI flows, you can run the Genkit developer UI in a separate terminal:
    ```bash
    npm run genkit:watch
    ```
    This will launch the Genkit inspector, typically available at `http://localhost:4000`.
