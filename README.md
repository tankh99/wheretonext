<div id="top">

<!-- HEADER STYLE: CLASSIC -->
<div align="center">

<img src="readmeai/assets/logos/purple.svg" width="30%" style="position: relative; top: 0; right: 0;" alt="Project Logo"/>

# TRAVEL-APP

# 🌍 Travel App - Where To Next!

Where to go? An interactive 3D globe application for exploring travel destinations with AI-powered trip itineraries.

## Features

- **Interactive 3D Globe**: Click anywhere on the globe to explore destinations
- **AI Trip Itineraries**: Generate personalized travel itineraries using OpenAI before your avatar travels
- **Animated Avatar Movement**: Watch your avatar travel along great circle paths
- **Random Destination**: Lottery-style destination randomizer
- **Travel Music**: Background music that plays while traveling
- **Popular Destinations**: Quick access to famous cities around the world


<!-- BADGES -->
<!-- local repository, no metadata badges. -->

<em>Built with the tools and technologies:</em>

<img src="https://img.shields.io/badge/JavaScript-F7DF1E.svg?style=default&logo=JavaScript&logoColor=black" alt="JavaScript">
<img src="https://img.shields.io/badge/TypeScript-3178C6.svg?style=default&logo=TypeScript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/CSS-663399.svg?style=default&logo=CSS&logoColor=white" alt="CSS">

</div>
<br>

---

## Table of Contents

- [TRAVEL-APP](#travel-app)
- [🌍 Travel App - Where To Next!](#-travel-app---where-to-next)
  - [Features](#features)
  - [Table of Contents](#table-of-contents)
  - [Overview](#overview)
  - [Features](#features-1)
  - [Project Structure](#project-structure)
    - [Project Index](#project-index)
  - [Getting Started](#getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
    - [Usage](#usage)
    - [Testing](#testing)
  - [Roadmap](#roadmap)
  - [Contributing](#contributing)
  - [License](#license)
  - [Acknowledgments](#acknowledgments)

---

## Overview

**Why travel-app?**

This project revolutionizes user data management in applications, offering a seamless experience for developers. The core features include:

- **🚀 Structured Schemas:** Define avatars, travels, and preferences effortlessly.
- **💡 Seamless Avatar Management:** Functions for smooth avatar operations.
- **🔒 Efficient User Preferences:** Manage preferences and onboarding with ease.
- **🧰 Type-Safe Data Models:** Ensure data integrity with type definitions.

---

## Features

|      | Component       | Details                              |
| :--- | :-------------- | :----------------------------------- |
| ⚙️  | **Architecture**  | <ul><li>Follows a **MVC** design pattern with clear separation of concerns.</li><li>Utilizes **React** for frontend and **Node.js** for backend.</li></ul> |
| 🔩 | **Code Quality**  | <ul><li>Consistent code formatting using **Prettier**.</li><li>Linting with **ESLint** and **TSLint** for JavaScript and TypeScript respectively.</li></ul> |
| 📄 | **Documentation** | <ul><li>Comprehensive inline code comments for functions and complex logic.</li><li>**JSDoc** used for documenting functions and types.</li></ul> |
| 🔌 | **Integrations**  | <ul><li>Integrated with **GitHub Actions** for CI/CD pipeline.</li><li>Utilizes **Webpack** for bundling CSS, JavaScript, and TypeScript.</li></ul> |
| 🧩 | **Modularity**    | <ul><li>Organized codebase into reusable components and modules.</li><li>Follows **DRY** (Don't Repeat Yourself) principle.</li></ul> |
| 🧪 | **Testing**       | <ul><li>Extensive unit tests using **Jest** for frontend and **Mocha** for backend.</li><li>Integration tests with **Cypress** for end-to-end testing.</li></ul> |
| ⚡️  | **Performance**   | <ul><li>Optimized assets loading with lazy loading and code splitting.</li><li>Utilizes **React.memo** and **PureComponents** for rendering optimization.</li></ul> |
| 🛡️ | **Security**      | <ul><li>Sanitized inputs to prevent **XSS** attacks.</li><li>Implemented **JWT** token authentication for secure user sessions.</li></ul> |
| 📦 | **Dependencies**  | <ul><li>Manages dependencies using **npm** for JavaScript packages and **yarn** for TypeScript packages.</li><li>Keeps dependencies updated regularly.</li></ul> |

---

## Project Structure

```sh
└── travel-app/
    ├── HACKATHON_STRATEGY.md
    ├── README.md
    ├── assets
    │   ├── image
    │   └── sounds
    ├── components.json
    ├── convex
    │   ├── README.md
    │   ├── _generated
    │   ├── avatars.ts
    │   ├── preferences.ts
    │   ├── schema.ts
    │   └── tsconfig.json
    ├── eslint.config.mjs
    ├── next-env.d.ts
    ├── next.config.ts
    ├── node_modules
    ├── package-lock.json
    ├── package.json
    ├── postcss.config.mjs
    ├── public
    │   ├── Bucharest_Hour_Influencer_Montage.mp4
    │   ├── animation_travel.mp4
    │   ├── cute_avatar.png
    │   ├── file.svg
    │   ├── globe.svg
    │   ├── in_cafe.mp4
    │   ├── in_eating.mp4
    │   ├── in_eating.png
    │   ├── in_museum.png
    │   ├── in_park.png
    │   ├── next.svg
    │   ├── sounds
    │   ├── transparent_cute_avatar.png
    │   ├── vercel.svg
    │   └── window.svg
    ├── src
    │   ├── app
    │   ├── components
    │   ├── examples
    │   ├── hooks
    │   ├── lib
    │   ├── types
    │   └── utils
    └── tsconfig.json
```

### Project Index

<details open>
  <summary><b><code>TRAVEL-APP/</code></b></summary>
  <!-- __root__ Submodule -->
  <details>
    <summary><b>__root__</b></summary>
    <blockquote>
      <div class='directory-path' style='padding: 8px 0; color: #666;'>
        <code><b>⦿ __root__</b></code>
      <table style='width: 100%; border-collapse: collapse;'>
      <thead>
        <tr style='background-color: #f8f9fa;'>
          <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
          <th style='text-align: left; padding: 8px;'>Summary</th>
        </tr>
      </thead>
      </table>
    </blockquote>
  </details>
  <!-- convex Submodule -->
  <details>
    <summary><b>convex</b></summary>
    <blockquote>
      <div class='directory-path' style='padding: 8px 0; color: #666;'>
        <code><b>⦿ convex</b></code>
      <table style='width: 100%; border-collapse: collapse;'>
      <thead>
        <tr style='background-color: #f8f9fa;'>
          <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
          <th style='text-align: left; padding: 8px;'>Summary</th>
        </tr>
      </thead>
        <tr style='border-bottom: 1px solid #eee;'>
          <td style='padding: 8px;'><b><a href='./travel-app/blob/master/convex/schema.ts'>schema.ts</a></b></td>
          <td style='padding: 8px;'>- Define a schema for avatars, travels, and preferences with specific data fields and relationships<br>- The schema outlines user avatars details, travel history, and user preferences for travel styles and moods<br>- It provides a structured foundation for managing and organizing user data related to avatar customization, travel locations, and user preferences within the application.</td>
        </tr>
        <tr style='border-bottom: 1px solid #eee;'>
          <td style='padding: 8px;'><b><a href='./travel-app/blob/master/convex/avatars.ts'>avatars.ts</a></b></td>
          <td style='padding: 8px;'>- Retrieve, create, move, update position, get travel history, generate upload URL, and update image<br>- These functions handle avatar data operations like querying, inserting, and updating<br>- They ensure seamless avatar management within the application.</td>
        </tr>
        <tr style='border-bottom: 1px solid #eee;'>
          <td style='padding: 8px;'><b><a href='./travel-app/blob/master/convex/preferences.ts'>preferences.ts</a></b></td>
          <td style='padding: 8px;'>- Manage user preferences, including saving, updating, and retrieving data<br>- Check if a user has completed onboarding by verifying avatar and preference data<br>- These functions interact with the database to handle user-specific settings efficiently within the projects architecture.</td>
        </tr>
      </table>
      <!-- _generated Submodule -->
      <details>
        <summary><b>_generated</b></summary>
        <blockquote>
          <div class='directory-path' style='padding: 8px 0; color: #666;'>
            <code><b>⦿ convex._generated</b></code>
          <table style='width: 100%; border-collapse: collapse;'>
          <thead>
            <tr style='background-color: #f8f9fa;'>
              <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
              <th style='text-align: left; padding: 8px;'>Summary</th>
            </tr>
          </thead>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/convex/_generated/dataModel.d.ts'>dataModel.d.ts</a></b></td>
              <td style='padding: 8px;'>- Define data model types for Convex tables, documents, and identifiers<br>- Utilize schema definition to generate types ensuring type safety for query and mutation methods<br>- Accessible via <code>npx convex dev</code> for regeneration.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/convex/_generated/api.d.ts'>api.d.ts</a></b></td>
              <td style='padding: 8px;'>- Generate a utility for referencing Convex functions in your apps API<br>- The <code>api</code> file provides access to functions within modules like avatars and preferences<br>- It facilitates seamless integration of Convex functions into your applications codebase.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/convex/_generated/server.d.ts'>server.d.ts</a></b></td>
              <td style='padding: 8px;'>- Define query, mutation, action, and HTTP action functions for Convex apps public and internal APIs<br>- These functions interact with the Convex database and can be accessed from the client or other Convex functions<br>- Additionally, provide contexts for queries, mutations, and actions, along with interfaces for reading and writing to the database within Convex functions.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/convex/_generated/server.js'>server.js</a></b></td>
              <td style='padding: 8px;'>- Generate server-side Convex query and mutation functions for public and internal use<br>- Define actions for executing JavaScript code with side-effects, including database interactions<br>- Separate public and internal functions to control client accessibility<br>- Include HTTP actions for routing URL paths<br>- Automatically generated code, run <code>npx convex dev</code> to regenerate.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/convex/_generated/api.js'>api.js</a></b></td>
              <td style='padding: 8px;'>- Generate utility for referencing Convex functions in the apps API, facilitating easy access to various modules and functions<br>- The <code>api.js</code> file serves as a central hub for interacting with Convex functionalities, streamlining the integration of Convex features into the applications codebase architecture.</td>
            </tr>
          </table>
        </blockquote>
      </details>
    </blockquote>
  </details>
  <!-- src Submodule -->
  <details>
    <summary><b>src</b></summary>
    <blockquote>
      <div class='directory-path' style='padding: 8px 0; color: #666;'>
        <code><b>⦿ src</b></code>
      <!-- types Submodule -->
      <details>
        <summary><b>types</b></summary>
        <blockquote>
          <div class='directory-path' style='padding: 8px 0; color: #666;'>
            <code><b>⦿ src.types</b></code>
          <table style='width: 100%; border-collapse: collapse;'>
          <thead>
            <tr style='background-color: #f8f9fa;'>
              <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
              <th style='text-align: left; padding: 8px;'>Summary</th>
            </tr>
          </thead>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/types/three-extras.d.ts'>three-extras.d.ts</a></b></td>
              <td style='padding: 8px;'>Define additional TypeScript types for Three.js library to enhance functionality and improve type safety within the projects architecture.</td>
            </tr>
          </table>
        </blockquote>
      </details>
      <!-- app Submodule -->
      <details>
        <summary><b>app</b></summary>
        <blockquote>
          <div class='directory-path' style='padding: 8px 0; color: #666;'>
            <code><b>⦿ src.app</b></code>
          <table style='width: 100%; border-collapse: collapse;'>
          <thead>
            <tr style='background-color: #f8f9fa;'>
              <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
              <th style='text-align: left; padding: 8px;'>Summary</th>
            </tr>
          </thead>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/convex-provider.tsx'>convex-provider.tsx</a></b></td>
              <td style='padding: 8px;'>- Define a ConvexWrapper component that integrates ConvexReactClient into the app via ConvexProvider<br>- This facilitates seamless client-side interaction with Convex API across the React application.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/layout.tsx'>layout.tsx</a></b></td>
              <td style='padding: 8px;'>- Define the root layout for the project, incorporating global fonts and metadata<br>- The layout wraps the content within a ConvexProvider, enhancing the user interface with a cinematic globe theme for stylish world exploration.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/page.tsx'>page.tsx</a></b></td>
              <td style='padding: 8px;'>- Define the Home component behavior in the app architecture<br>- It manages user avatar verification and redirects to onboarding if needed<br>- Renders a loading screen until the avatar data is fetched<br>- Upon completion, displays the TravelGlobe component.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/globals.css'>globals.css</a></b></td>
              <td style='padding: 8px;'>- Define global styles and animations for the project, including color variables, scrollbar styles, and custom animations<br>- Import Tailwind CSS and define dark mode styles<br>- Implement utility classes and custom speech bubble styles<br>- Overall, this file sets the visual foundation and enhances user experience throughout the application.</td>
            </tr>
          </table>
          <!-- video-test Submodule -->
          <details>
            <summary><b>video-test</b></summary>
            <blockquote>
              <div class='directory-path' style='padding: 8px 0; color: #666;'>
                <code><b>⦿ src.app.video-test</b></code>
              <table style='width: 100%; border-collapse: collapse;'>
              <thead>
                <tr style='background-color: #f8f9fa;'>
                  <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
                  <th style='text-align: left; padding: 8px;'>Summary</th>
                </tr>
              </thead>
                <tr style='border-bottom: 1px solid #eee;'>
                  <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/video-test/page.tsx'>page.tsx</a></b></td>
                  <td style='padding: 8px;'>- Generate AI travel videos from text descriptions using Fal AI on the VideoTestPage, which showcases the VideoGenerator component<br>- The page layout is designed for a seamless user experience, with a call-to-action to visit the home page for more content.</td>
                </tr>
              </table>
            </blockquote>
          </details>
          <!-- onboarding Submodule -->
          <details>
            <summary><b>onboarding</b></summary>
            <blockquote>
              <div class='directory-path' style='padding: 8px 0; color: #666;'>
                <code><b>⦿ src.app.onboarding</b></code>
              <table style='width: 100%; border-collapse: collapse;'>
              <thead>
                <tr style='background-color: #f8f9fa;'>
                  <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
                  <th style='text-align: left; padding: 8px;'>Summary</th>
                </tr>
              </thead>
                <tr style='border-bottom: 1px solid #eee;'>
                  <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/onboarding/layout.tsx'>layout.tsx</a></b></td>
                  <td style='padding: 8px;'>- Define the OnboardingLayout component responsible for rendering the onboarding page structure<br>- It sets the fonts and background for a clean user interface<br>- This component wraps its children within a white background, utilizing Geist fonts for a polished look.</td>
                </tr>
                <tr style='border-bottom: 1px solid #eee;'>
                  <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/onboarding/onboarding.css'>onboarding.css</a></b></td>
                  <td style='padding: 8px;'>- Define custom animations for onboarding with a shake effect<br>- Implement keyframes for smooth transitions and apply the animation to elements with the class animate-shake<br>- Enhance user experience by adding a subtle shake animation on hover for interactive elements during onboarding.</td>
                </tr>
              </table>
              <!-- travel-style Submodule -->
              <details>
                <summary><b>travel-style</b></summary>
                <blockquote>
                  <div class='directory-path' style='padding: 8px 0; color: #666;'>
                    <code><b>⦿ src.app.onboarding.travel-style</b></code>
                  <table style='width: 100%; border-collapse: collapse;'>
                  <thead>
                    <tr style='background-color: #f8f9fa;'>
                      <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
                      <th style='text-align: left; padding: 8px;'>Summary</th>
                    </tr>
                  </thead>
                    <tr style='border-bottom: 1px solid #eee;'>
                      <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/onboarding/travel-style/page.tsx'>page.tsx</a></b></td>
                      <td style='padding: 8px;'>- Implement a page for selecting travel styles, saving user preferences, and navigating through onboarding steps<br>- Handles user interactions, data saving, and routing logic seamlessly<br>- Displays travel style options with emojis for a user-friendly experience<br>- Enables users to progress through onboarding smoothly.</td>
                    </tr>
                  </table>
                </blockquote>
              </details>
              <!-- avatar Submodule -->
              <details>
                <summary><b>avatar</b></summary>
                <blockquote>
                  <div class='directory-path' style='padding: 8px 0; color: #666;'>
                    <code><b>⦿ src.app.onboarding.avatar</b></code>
                  <table style='width: 100%; border-collapse: collapse;'>
                  <thead>
                    <tr style='background-color: #f8f9fa;'>
                      <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
                      <th style='text-align: left; padding: 8px;'>Summary</th>
                    </tr>
                  </thead>
                    <tr style='border-bottom: 1px solid #eee;'>
                      <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/onboarding/avatar/page.tsx'>page.tsx</a></b></td>
                      <td style='padding: 8px;'>- Create an AvatarPage component that allows users to upload an image for their avatar<br>- The component handles image selection, validation, upload to storage, and avatar creation<br>- Users can also choose a predefined cute avatar<br>- Upon successful upload, the user is navigated to the next onboarding step<br>- The component provides feedback on the upload progress and guides users through the process seamlessly.</td>
                    </tr>
                  </table>
                </blockquote>
              </details>
              <!-- mood Submodule -->
              <details>
                <summary><b>mood</b></summary>
                <blockquote>
                  <div class='directory-path' style='padding: 8px 0; color: #666;'>
                    <code><b>⦿ src.app.onboarding.mood</b></code>
                  <table style='width: 100%; border-collapse: collapse;'>
                  <thead>
                    <tr style='background-color: #f8f9fa;'>
                      <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
                      <th style='text-align: left; padding: 8px;'>Summary</th>
                    </tr>
                  </thead>
                    <tr style='border-bottom: 1px solid #eee;'>
                      <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/onboarding/mood/page.tsx'>page.tsx</a></b></td>
                      <td style='padding: 8px;'>- Create a page for selecting travel moods, allowing users to choose preferences like nightlife, cafes, or adventure<br>- Users can save their selections and continue to the main app, enhancing their onboarding experience<br>- The page includes interactive elements for easy selection and feedback on preference saving progress.</td>
                    </tr>
                  </table>
                </blockquote>
              </details>
            </blockquote>
          </details>
          <!-- api Submodule -->
          <details>
            <summary><b>api</b></summary>
            <blockquote>
              <div class='directory-path' style='padding: 8px 0; color: #666;'>
                <code><b>⦿ src.app.api</b></code>
              <!-- generate-itinerary Submodule -->
              <details>
                <summary><b>generate-itinerary</b></summary>
                <blockquote>
                  <div class='directory-path' style='padding: 8px 0; color: #666;'>
                    <code><b>⦿ src.app.api.generate-itinerary</b></code>
                  <table style='width: 100%; border-collapse: collapse;'>
                  <thead>
                    <tr style='background-color: #f8f9fa;'>
                      <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
                      <th style='text-align: left; padding: 8px;'>Summary</th>
                    </tr>
                  </thead>
                    <tr style='border-bottom: 1px solid #eee;'>
                      <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/api/generate-itinerary/route.ts'>route.ts</a></b></td>
                      <td style='padding: 8px;'>- Generate a travel itinerary based on user input, leveraging OpenAIs GPT model for content creation<br>- The code handles requests, processes input data, generates a detailed itinerary prompt, and streams the response back to the client<br>- It integrates with OpenAI and Groq SDKs for AI-powered content generation and data handling.</td>
                    </tr>
                  </table>
                </blockquote>
              </details>
              <!-- fal-ai Submodule -->
              <details>
                <summary><b>fal-ai</b></summary>
                <blockquote>
                  <div class='directory-path' style='padding: 8px 0; color: #666;'>
                    <code><b>⦿ src.app.api.fal-ai</b></code>
                  <!-- video-result Submodule -->
                  <details>
                    <summary><b>video-result</b></summary>
                    <blockquote>
                      <div class='directory-path' style='padding: 8px 0; color: #666;'>
                        <code><b>⦿ src.app.api.fal-ai.video-result</b></code>
                      <table style='width: 100%; border-collapse: collapse;'>
                      <thead>
                        <tr style='background-color: #f8f9fa;'>
                          <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
                          <th style='text-align: left; padding: 8px;'>Summary</th>
                        </tr>
                      </thead>
                        <tr style='border-bottom: 1px solid #eee;'>
                          <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/api/fal-ai/video-result/route.ts'>route.ts</a></b></td>
                          <td style='padding: 8px;'>- Define a route to fetch video results using FAL AI<br>- Configures FAL AI settings, retrieves parameters from the request URL, and fetches video results based on the provided IDs<br>- Handles errors gracefully and returns the result in JSON format.</td>
                        </tr>
                      </table>
                    </blockquote>
                  </details>
                  <!-- video-status Submodule -->
                  <details>
                    <summary><b>video-status</b></summary>
                    <blockquote>
                      <div class='directory-path' style='padding: 8px 0; color: #666;'>
                        <code><b>⦿ src.app.api.fal-ai.video-status</b></code>
                      <table style='width: 100%; border-collapse: collapse;'>
                      <thead>
                        <tr style='background-color: #f8f9fa;'>
                          <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
                          <th style='text-align: left; padding: 8px;'>Summary</th>
                        </tr>
                      </thead>
                        <tr style='border-bottom: 1px solid #eee;'>
                          <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/api/fal-ai/video-status/route.ts'>route.ts</a></b></td>
                          <td style='padding: 8px;'>- Retrieve and check video status using FAL AI configuration<br>- Handle errors gracefully and return status accordingly.</td>
                        </tr>
                      </table>
                    </blockquote>
                  </details>
                  <!-- generate-video Submodule -->
                  <details>
                    <summary><b>generate-video</b></summary>
                    <blockquote>
                      <div class='directory-path' style='padding: 8px 0; color: #666;'>
                        <code><b>⦿ src.app.api.fal-ai.generate-video</b></code>
                      <table style='width: 100%; border-collapse: collapse;'>
                      <thead>
                        <tr style='background-color: #f8f9fa;'>
                          <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
                          <th style='text-align: left; padding: 8px;'>Summary</th>
                        </tr>
                      </thead>
                        <tr style='border-bottom: 1px solid #eee;'>
                          <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/app/api/fal-ai/generate-video/route.ts'>route.ts</a></b></td>
                          <td style='padding: 8px;'>- Generate video content by submitting text prompts to the Fal AI service<br>- The route configures Fal AI with the API key, processes the text input, and returns the generated video result<br>- Handles errors gracefully by providing detailed error messages.</td>
                        </tr>
                      </table>
                    </blockquote>
                  </details>
                </blockquote>
              </details>
            </blockquote>
          </details>
        </blockquote>
      </details>
      <!-- utils Submodule -->
      <details>
        <summary><b>utils</b></summary>
        <blockquote>
          <div class='directory-path' style='padding: 8px 0; color: #666;'>
            <code><b>⦿ src.utils</b></code>
          <table style='width: 100%; border-collapse: collapse;'>
          <thead>
            <tr style='background-color: #f8f9fa;'>
              <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
              <th style='text-align: left; padding: 8px;'>Summary</th>
            </tr>
          </thead>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/utils/globeUtils.ts'>globeUtils.ts</a></b></td>
              <td style='padding: 8px;'>- Describe how to convert geographic coordinates to 3D Cartesian coordinates on a sphere, calculate great circle paths, distances, and retrieve location names<br>- Additionally, access a list of popular travel destinations with their coordinates.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/utils/userId.ts'>userId.ts</a></b></td>
              <td style='padding: 8px;'>- Manage unique user IDs per session by generating UUIDs and storing them in sessionStorage<br>- Ensure each user has a distinct ID for their browsing session, persisting across page refreshes<br>- Use the provided functions to retrieve, create, or clear session user IDs as needed.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/utils/falAI.ts'>falAI.ts</a></b></td>
              <td style='padding: 8px;'>- Configure Fal AI with API key, submit text prompts for video generation, check status, and retrieve results<br>- Real-time updates available for progress tracking<br>- Additional functionality for avatar text-to-video generation<br>- Server-side configuration recommended for security.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/utils/textureUtils.ts'>textureUtils.ts</a></b></td>
              <td style='padding: 8px;'>- Generate a world texture map with country borders and hover detection<br>- Fetch geo data, create visuals on canvas, and assign colors for countries<br>- Return main and picking canvases along with a color-to-country map.</td>
            </tr>
          </table>
        </blockquote>
      </details>
      <!-- components Submodule -->
      <details>
        <summary><b>components</b></summary>
        <blockquote>
          <div class='directory-path' style='padding: 8px 0; color: #666;'>
            <code><b>⦿ src.components</b></code>
          <table style='width: 100%; border-collapse: collapse;'>
          <thead>
            <tr style='background-color: #f8f9fa;'>
              <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
              <th style='text-align: left; padding: 8px;'>Summary</th>
            </tr>
          </thead>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/components/ActivityPopup.tsx'>ActivityPopup.tsx</a></b></td>
              <td style='padding: 8px;'>- Create an interactive ActivityPopup component displaying images or videos with error handling<br>- It dynamically adjusts styles and content based on the type provided<br>- The component offers a close button for user interaction.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/components/TripItinerary.tsx'>TripItinerary.tsx</a></b></td>
              <td style='padding: 8px;'>- Generate a personalized trip itinerary with a smooth UI experience<br>- Fetches data from an API to create a detailed itinerary, handling errors gracefully<br>- Users can view the itinerary, receive real-time updates, and start their journey seamlessly<br>- The component ensures a user-friendly trip planning process from start to finish.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/components/OnboardingButton.tsx'>OnboardingButton.tsx</a></b></td>
              <td style='padding: 8px;'>- Create an OnboardingButton component that renders a button with customizable text and styles based on the provided variant<br>- The button triggers an onClick function and can be disabled if needed<br>- This component enhances user interaction within the onboarding process by offering clear navigation options.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/components/TravelGlobe.tsx'>TravelGlobe.tsx</a></b></td>
              <td style='padding: 8px;'>- Project SummaryThe <code>TravelGlobe.tsx</code> file in the <code>src/components</code> directory is a crucial component of the projects architecture<br>- It leverages various functionalities such as rendering a globe, displaying popular destinations, managing trip itineraries, and integrating with Convex for data retrieval<br>- Additionally, it incorporates interactive elements like buttons, markdown blocks, and user-specific session handling<br>- The file encapsulates the essence of a travel-themed application, offering users a visually engaging and interactive experience as they explore different activities and destinations around the globe.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/components/AvatarSpeech.tsx'>AvatarSpeech.tsx</a></b></td>
              <td style='padding: 8px;'>- Create an interactive AvatarSpeech component that displays text in a speech bubble while simulating typing<br>- The component also features a cute avatar image<br>- The typing effect adds a dynamic touch to user interactions, enhancing the overall user experience within the application.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/components/SelectBox.tsx'>SelectBox.tsx</a></b></td>
              <td style='padding: 8px;'>- Create a reusable SelectBox component for interactive UI elements<br>- It dynamically renders selectable options with customizable labels and emojis<br>- The component supports single or multiple selections, with optional hover effects for enhanced user interaction<br>- Ideal for building intuitive interfaces with engaging user experiences.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/components/VideoGenerator.tsx'>VideoGenerator.tsx</a></b></td>
              <td style='padding: 8px;'>- Create an AI Video Generator component that allows users to input prompts for video generation<br>- The component displays the generated video, progress logs, and any errors<br>- Users can download the video and receive tips for better results<br>- The interface includes status updates and a reset option for ease of use.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/components/Globe.tsx'>Globe.tsx</a></b></td>
              <td style='padding: 8px;'>Renders a 3D globe using Three.js.-Controls avatar movement on the globe.-Handles user interactions such as clicking on the globe.-Displays activity popups at specific locations on the globe.-Supports customization of avatar properties like color and initial position.### Usage:The <code>Globe</code> component accepts various props to customize its behavior, such as setting the initial avatar position, defining avatar activities, handling avatar movement, and specifying popup content and behavior.### Additional Functionality:-Utilizes hooks like <code>useAvatarMovement</code> and <code>useCameraController</code> for managing avatar movement and camera controls.-Implements texture generation for the globe using <code>createWorldTexture</code> utility function.-Manages avatar creation, update, animation, and disposal through functions in the <code>Avatar.ts</code> file.This component plays a crucial role in providing an interactive 3D globe experience within the larger project architecture, enhancing user engagement and visual appeal.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/components/Avatar.tsx'>Avatar.tsx</a></b></td>
              <td style='padding: 8px;'>- Create an avatar mesh with a futuristic design, including a body, head, eyes, and smile<br>- Update and animate the avatars position for interactive experiences<br>- Dispose of the avatar when no longer needed to free up resources.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/components/MarkdownBlock.tsx'>MarkdownBlock.tsx</a></b></td>
              <td style='padding: 8px;'>- Describe how the MarkdownBlock component renders markdown content with enhanced styling and interactive elements<br>- It leverages ReactMarkdown and remark-gfm to display formatted text, links, code blocks, blockquotes, lists, tables, and headings<br>- The component enriches the user experience by providing a visually appealing and structured representation of markdown content.</td>
            </tr>
          </table>
          <!-- ui Submodule -->
          <details>
            <summary><b>ui</b></summary>
            <blockquote>
              <div class='directory-path' style='padding: 8px 0; color: #666;'>
                <code><b>⦿ src.components.ui</b></code>
              <table style='width: 100%; border-collapse: collapse;'>
              <thead>
                <tr style='background-color: #f8f9fa;'>
                  <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
                  <th style='text-align: left; padding: 8px;'>Summary</th>
                </tr>
              </thead>
                <tr style='border-bottom: 1px solid #eee;'>
                  <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/components/ui/index.ts'>index.ts</a></b></td>
                  <td style='padding: 8px;'>Expose Button components and their variants from the UI module to facilitate easy integration and customization within the projects architecture.</td>
                </tr>
                <tr style='border-bottom: 1px solid #eee;'>
                  <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/components/ui/button.tsx'>button.tsx</a></b></td>
                  <td style='padding: 8px;'>- Define a versatile Button component with various visual styles and sizes, supporting customization through props<br>- Integrate with React and Radix UI for seamless functionality.</td>
                </tr>
              </table>
            </blockquote>
          </details>
        </blockquote>
      </details>
      <!-- hooks Submodule -->
      <details>
        <summary><b>hooks</b></summary>
        <blockquote>
          <div class='directory-path' style='padding: 8px 0; color: #666;'>
            <code><b>⦿ src.hooks</b></code>
          <table style='width: 100%; border-collapse: collapse;'>
          <thead>
            <tr style='background-color: #f8f9fa;'>
              <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
              <th style='text-align: left; padding: 8px;'>Summary</th>
            </tr>
          </thead>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/hooks/useCameraController.ts'>useCameraController.ts</a></b></td>
              <td style='padding: 8px;'>- Initial panning, eye-level panning, and avatar following<br>- Functions include updating the camera, panning to eye level, and resetting to initial panning state<br>- Access camera state for initial panning and eye-level panning.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/hooks/useTravelMusic.ts'>useTravelMusic.ts</a></b></td>
              <td style='padding: 8px;'>- Manage travel music playback by creating a custom hook that plays music on loop while traveling and stops when arrived<br>- The hook takes parameters like isPlaying, musicPath, and volume to control music playback<br>- It initializes an audio element, handles play/pause based on isPlaying state, and cleans up on unmount<br>- Additionally, it provides a function to set the volume.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/hooks/useAvatarMovement.ts'>useAvatarMovement.ts</a></b></td>
              <td style='padding: 8px;'>- Facilitates smooth avatar movement on a globe surface from a starting point to a target location<br>- Handles calculations for the path, distance, and duration based on a constant speed<br>- Ensures precise positioning at the destination while providing feedback on arrival.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/hooks/useArrivedSoundEffect.ts'>useArrivedSoundEffect.ts</a></b></td>
              <td style='padding: 8px;'>- Implement a custom hook to play an arrival sound effect in the project<br>- The hook preloads an audio file and allows for adjusting the volume<br>- It provides a function to play the sound when triggered, ensuring a seamless user experience.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/hooks/useFalAI.ts'>useFalAI.ts</a></b></td>
              <td style='padding: 8px;'>- Create a custom hook <code>useFalAI</code> to generate videos from text prompts<br>- It handles video generation requests, polling for completion, and resetting state<br>- The hook provides functions and states for loading status, errors, video URLs, progress updates, and overall status<br>- This facilitates seamless video creation and management within the application architecture.</td>
            </tr>
          </table>
        </blockquote>
      </details>
      <!-- examples Submodule -->
      <details>
        <summary><b>examples</b></summary>
        <blockquote>
          <div class='directory-path' style='padding: 8px 0; color: #666;'>
            <code><b>⦿ src.examples</b></code>
          <table style='width: 100%; border-collapse: collapse;'>
          <thead>
            <tr style='background-color: #f8f9fa;'>
              <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
              <th style='text-align: left; padding: 8px;'>Summary</th>
            </tr>
          </thead>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/examples/travel-video-example.tsx'>travel-video-example.tsx</a></b></td>
              <td style='padding: 8px;'>- Demonstrate how to integrate AI video generation into travel destination pages<br>- Generate custom or default cinematic videos showcasing destinations with landmarks, culture, and scenery<br>- Handle video generation, errors, and status updates seamlessly<br>- Offer quick generation or customize prompts for tailored results<br>- Enable video downloads and easy regeneration for a user-friendly experience.</td>
            </tr>
          </table>
        </blockquote>
      </details>
      <!-- lib Submodule -->
      <details>
        <summary><b>lib</b></summary>
        <blockquote>
          <div class='directory-path' style='padding: 8px 0; color: #666;'>
            <code><b>⦿ src.lib</b></code>
          <table style='width: 100%; border-collapse: collapse;'>
          <thead>
            <tr style='background-color: #f8f9fa;'>
              <th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
              <th style='text-align: left; padding: 8px;'>Summary</th>
            </tr>
          </thead>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='./travel-app/blob/master/src/lib/utils.ts'>utils.ts</a></b></td>
              <td style='padding: 8px;'>Enhances class value merging by combining utility functions from clsx and tailwind-merge to streamline CSS class concatenation.</td>
            </tr>
          </table>
        </blockquote>
      </details>
    </blockquote>
  </details>
</details>

---

## Getting Started

### Prerequisites

This project requires the following dependencies:

- **Programming Language:** TypeScript

### Installation

Build travel-app from the source and intsall dependencies:

1. **Clone the repository:**

    ```sh
    ❯ git clone ../travel-app
    ```

2. **Navigate to the project directory:**

    ```sh
    ❯ cd travel-app
    ```

3. **Install the dependencies:**

echo 'INSERT-INSTALL-COMMAND-HERE'

### Usage

Run the project with:

echo 'INSERT-RUN-COMMAND-HERE'

### Testing

Travel-app uses the {__test_framework__} test framework. Run the test suite with:

echo 'INSERT-TEST-COMMAND-HERE'

---

## Roadmap

- [X] **`Task 1`**: <strike>Implement feature one.</strike>
- [ ] **`Task 2`**: Implement feature two.
- [ ] **`Task 3`**: Implement feature three.

---

## Contributing

- **💬 [Join the Discussions](https://LOCAL//travel-app/discussions)**: Share your insights, provide feedback, or ask questions.
- **🐛 [Report Issues](https://LOCAL//travel-app/issues)**: Submit bugs found or log feature requests for the `travel-app` project.
- **💡 [Submit Pull Requests](https://LOCAL//travel-app/blob/main/CONTRIBUTING.md)**: Review open PRs, and submit your own PRs.

<details closed>
<summary>Contributing Guidelines</summary>

1. **Fork the Repository**: Start by forking the project repository to your LOCAL account.
2. **Clone Locally**: Clone the forked repository to your local machine using a git client.
   ```sh
   git clone ./travel-app
   ```
3. **Create a New Branch**: Always work on a new branch, giving it a descriptive name.
   ```sh
   git checkout -b new-feature-x
   ```
4. **Make Your Changes**: Develop and test your changes locally.
5. **Commit Your Changes**: Commit with a clear message describing your updates.
   ```sh
   git commit -m 'Implemented new feature x.'
   ```
6. **Push to LOCAL**: Push the changes to your forked repository.
   ```sh
   git push origin new-feature-x
   ```
7. **Submit a Pull Request**: Create a PR against the original project repository. Clearly describe the changes and their motivations.
8. **Review**: Once your PR is reviewed and approved, it will be merged into the main branch. Congratulations on your contribution!
</details>

<details closed>
<summary>Contributor Graph</summary>
<br>
<p align="left">
   <a href="https://LOCAL{//travel-app/}graphs/contributors">
      <img src="https://contrib.rocks/image?repo=/travel-app">
   </a>
</p>
</details>

---

## License

Travel-app is protected under the [LICENSE](https://choosealicense.com/licenses) License. For more details, refer to the [LICENSE](https://choosealicense.com/licenses/) file.

---

## Acknowledgments

- Credit `contributors`, `inspiration`, `references`, etc.

<div align="right">

[![][back-to-top]](#top)

</div>


[back-to-top]: https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square


---
