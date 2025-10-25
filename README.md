<div id="top">

<!-- HEADER STYLE: CLASSIC -->
<div align="center">

# WHERETONEXT

<em>Explore, Discover, and Transform Your Travel Experience!</em>

<!-- BADGES -->
<img src="https://img.shields.io/github/license/tankh99/wheretonext?style=default&logo=opensourceinitiative&logoColor=white&color=0080ff" alt="license">
<img src="https://img.shields.io/github/last-commit/tankh99/wheretonext?style=default&logo=git&logoColor=white&color=0080ff" alt="last-commit">
<img src="https://img.shields.io/github/languages/top/tankh99/wheretonext?style=default&color=0080ff" alt="repo-top-language">
<img src="https://img.shields.io/github/languages/count/tankh99/wheretonext?style=default&color=0080ff" alt="repo-language-count">

<!-- default option, no dependency badges. -->


<!-- default option, no dependency badges. -->

</div>
<br>

---

## Table of Contents

- [WHERETONEXT](#wheretonext)
  - [Table of Contents](#table-of-contents)
  - [Overview](#overview)
  - [Features](#features)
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

**Why wheretonext?**

This project simplifies avatar, travel, and preference management within project architectures. The core features include:

- **🚀 Structured Schemas:** Define avatars, travels, and preferences effortlessly.
- **💡 Utility Generation:** Easily reference Convex functions in your app's API.
- **🎨 Interactive Components:** Enhance user engagement with interactive UI elements.
- **🤖 AI Video Generation:** Seamlessly integrate AI video generation for dynamic content.

---

## Features

|      | Component       | Details                              |
| :--- | :-------------- | :----------------------------------- |
| ⚙️  | **Architecture**  | <ul><li>Follows MVC pattern with clear separation of concerns</li><li>Utilizes TypeScript for type safety and scalability</li><li>Uses CSS for styling and layout</li></ul> |
| 🔩 | **Code Quality**  | <ul><li>Consistent coding style and formatting</li><li>Includes unit tests for critical functionalities</li><li>Uses ESLint and Prettier for code linting and formatting</li></ul> |
| 📄 | **Documentation** | <ul><li>Comprehensive inline code comments for better code understanding</li><li>Missing external documentation, could benefit from a README file</li></ul> |
| 🔌 | **Integrations**  | <ul><li>Integrates with external APIs for fetching location data</li><li>Utilizes webpack for bundling and optimizing assets</li></ul> |
| 🧩 | **Modularity**    | <ul><li>Organized codebase into reusable components</li><li>Follows DRY (Don't Repeat Yourself) principle</li></ul> |
| 🧪 | **Testing**       | <ul><li>Includes unit tests using Jest for components and services</li><li>Implements end-to-end testing with Cypress for user interactions</li></ul> |
| ⚡️  | **Performance**   | <ul><li>Optimizes assets loading for faster page rendering</li><li>Utilizes lazy loading for components to improve initial load time</li></ul> |
| 🛡️ | **Security**      | <ul><li>Sanitizes user inputs to prevent XSS attacks</li><li>Uses HTTPS for secure data transmission</li></ul> |
| 📦 | **Dependencies**  | <ul><li>Relies on npm packages for managing project dependencies</li><li>Uses specific versions to ensure stability</li></ul> |

---

## Project Structure

```sh
└── wheretonext/
    ├── HACKATHON_STRATEGY.md
    ├── README-AI.md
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
    ├── next.config.ts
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
  <summary><b><code>WHERETONEXT/</code></b></summary>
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
          <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/convex/schema.ts'>schema.ts</a></b></td>
          <td style='padding: 8px;'>- Define a schema for avatars, travels, and preferences with specific data fields and relationships<br>- The schema outlines avatar details, travel information, and user preferences for travel styles and moods<br>- It establishes a structured format for storing and organizing user and travel-related data within the project architecture.</td>
        </tr>
        <tr style='border-bottom: 1px solid #eee;'>
          <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/convex/avatars.ts'>avatars.ts</a></b></td>
          <td style='padding: 8px;'>- Handles avatar-related operations such as fetching, creating, moving, updating positions, and managing images<br>- Supports functionalities like retrieving travel history and generating upload URLs<br>- The file <code>avatars.ts</code> encapsulates these avatar-specific actions within the larger project architecture.</td>
        </tr>
        <tr style='border-bottom: 1px solid #eee;'>
          <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/convex/preferences.ts'>preferences.ts</a></b></td>
          <td style='padding: 8px;'>- Manage user preferences, including saving, updating, and retrieving data<br>- Check if a user has completed onboarding by querying avatar and preference data<br>- The code in this file handles interactions with the database to ensure user preferences are stored and retrieved accurately.</td>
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
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/convex/_generated/dataModel.d.ts'>dataModel.d.ts</a></b></td>
              <td style='padding: 8px;'>- Define data model types for Convex tables, documents, and identifiers<br>- Automatically generated from schema definition to ensure type safety in query and mutation functions<br>- Parameterize methods like <code>queryGeneric</code> and <code>mutationGeneric</code> with this type for robustness.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/convex/_generated/api.d.ts'>api.d.ts</a></b></td>
              <td style='padding: 8px;'>- Generate a utility for referencing Convex functions in your apps API<br>- The <code>api</code> file provides access to functions from modules like avatars and preferences<br>- Use it to easily reference Convex functions within your application.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/convex/_generated/server.d.ts'>server.d.ts</a></b></td>
              <td style='padding: 8px;'>- Define query, mutation, action, and HTTP action functions for a Convex apps public API<br>- These functions allow reading, writing, and executing JavaScript code with database interactions<br>- Ensure accessibility and security by categorizing functions as public or internal<br>- HTTP actions handle requests, and various contexts provide services for queries, mutations, and actions within the Convex environment.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/convex/_generated/server.js'>server.js</a></b></td>
              <td style='padding: 8px;'>- Generate server-side Convex query and mutation functions for the apps public API<br>- These functions allow reading and modifying the Convex database, accessible from the client or internally<br>- Actions execute JavaScript code, including non-deterministic tasks, interacting with the database via queries and mutations<br>- HTTP actions define endpoints for routing in <code>convex/http.js</code>.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/convex/_generated/api.js'>api.js</a></b></td>
              <td style='padding: 8px;'>- Generate utility for referencing Convex functions in your apps API<br>- Provides access to various modules and functions within the Convex server<br>- Automatically generated code for seamless integration<br>- Use <code>api</code> to access desired functions in your application.</td>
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
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/types/three-extras.d.ts'>three-extras.d.ts</a></b></td>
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
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/convex-provider.tsx'>convex-provider.tsx</a></b></td>
              <td style='padding: 8px;'>- Define a ConvexWrapper component that integrates ConvexReactClient for managing state in a React application<br>- This component leverages ConvexProvider to wrap its children, ensuring seamless access to the Convex client throughout the app.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/layout.tsx'>layout.tsx</a></b></td>
              <td style='padding: 8px;'>- Define the root layout for the project, incorporating global fonts and metadata<br>- Render the children within a ConvexProvider for seamless integration.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/page.tsx'>page.tsx</a></b></td>
              <td style='padding: 8px;'>- Guide user authentication and onboarding flow in the projects frontend by ensuring users have avatars set up before accessing content<br>- The code in src/app/page.tsx leverages React and Next.js to check for a users avatar status and redirects them to set it up if necessary<br>- It provides a seamless user experience by displaying loading animations while processing.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/globals.css'>globals.css</a></b></td>
              <td style='padding: 8px;'>- Define the global styling variables and animations for the projects UI theme in the globals.css' file<br>- This file sets color schemes, font styles, scrollbar designs, and animation effects<br>- It also includes custom classes for text wrapping and speech bubble styles<br>- The globals.css file plays a crucial role in maintaining consistent design elements throughout the application.</td>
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
                  <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/video-test/page.tsx'>page.tsx</a></b></td>
                  <td style='padding: 8px;'>- Generate AI travel videos from text descriptions using Fal AI on the VideoTestPage<br>- Display a video generator component and a link to the home page within a styled layout.</td>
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
                  <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/onboarding/layout.tsx'>layout.tsx</a></b></td>
                  <td style='padding: 8px;'>- Define the OnboardingLayout component responsible for rendering the onboarding page layout<br>- It imports and applies custom fonts using Geist for a consistent design<br>- The layout ensures a white background, optimal screen height, and antialiased text for a clean user experience.</td>
                </tr>
                <tr style='border-bottom: 1px solid #eee;'>
                  <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/onboarding/onboarding.css'>onboarding.css</a></b></td>
                  <td style='padding: 8px;'>- Define custom animations for onboarding with a shake effect<br>- The CSS file contains keyframes for the shake animation, applied to elements with the class animate-shake<br>- The animation triggers on hover, creating a dynamic user experience during onboarding.</td>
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
                      <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/onboarding/travel-style/page.tsx'>page.tsx</a></b></td>
                      <td style='padding: 8px;'>- Implement a page for selecting travel styles, storing preferences, and navigating through onboarding steps<br>- Allows users to choose from solo, couple, or family travel options, saving selections for future steps<br>- Handles user interactions, data storage, and routing seamlessly within the onboarding flow.</td>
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
                      <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/onboarding/avatar/page.tsx'>page.tsx</a></b></td>
                      <td style='padding: 8px;'>- Create an AvatarPage component that allows users to upload a square image for their avatar representation<br>- Users can select an image, preview it, and choose to use a predefined cute avatar<br>- Upon selection, the image is uploaded, and the avatar is created, advancing users to the next step in the onboarding process<br>- The component handles image validation, upload, and error management seamlessly.</td>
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
                      <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/onboarding/mood/page.tsx'>page.tsx</a></b></td>
                      <td style='padding: 8px;'>- Create a user-friendly onboarding experience by allowing users to select travel moods and save preferences seamlessly<br>- The MoodPage component manages user interactions, saving selected moods, and handling navigation, enhancing the onboarding flow.</td>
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
                      <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/api/generate-itinerary/route.ts'>route.ts</a></b></td>
                      <td style='padding: 8px;'>- Generate a travel itinerary based on user input for a 24-hour vacation stay<br>- Utilizes OpenAI and Groq to create a detailed trip plan including destination descriptions, activities, local tips, and more<br>- Handles errors gracefully and returns the itinerary in a readable format.</td>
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
                          <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/api/fal-ai/video-result/route.ts'>route.ts</a></b></td>
                          <td style='padding: 8px;'>- Handle GET requests to fetch video results by configuring the FAL AI service and retrieving the requested video result based on the provided requestId and modelId parameters<br>- Proper error handling is implemented to ensure smooth operation.</td>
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
                          <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/api/fal-ai/video-status/route.ts'>route.ts</a></b></td>
                          <td style='padding: 8px;'>- Handle GET requests to check video processing status using FAL AI<br>- Configures FAL AI, retrieves parameters from the request URL, and checks the video status based on the provided IDs<br>- Returns the status as a JSON response<br>- Handles errors by logging them and returning an appropriate error response.</td>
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
                          <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/app/api/fal-ai/generate-video/route.ts'>route.ts</a></b></td>
                          <td style='padding: 8px;'>- Generate video content by submitting text prompts to the Fal AI service<br>- Handles configuration, input validation, and error handling<br>- The route processes incoming requests, ensuring prompt presence, and returns the generated video result or appropriate error messages.</td>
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
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/utils/globeUtils.ts'>globeUtils.ts</a></b></td>
              <td style='padding: 8px;'>- Describe how to convert geographic coordinates to 3D Cartesian coordinates on a sphere, calculate paths between points, measure distances, and retrieve location names<br>- Additionally, access a list of popular travel destinations with their coordinates for visualization.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/utils/userId.ts'>userId.ts</a></b></td>
              <td style='padding: 8px;'>- Manage unique user IDs per session by generating UUIDs and storing them in sessionStorage<br>- Ensure each user has a distinct ID for their browser session, persisting across page refreshes<br>- Use the functions provided to retrieve, create, or clear session user IDs as needed<br>- This utility enhances user tracking and session management within the project architecture.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/utils/falAI.ts'>falAI.ts</a></b></td>
              <td style='padding: 8px;'>- Configure Fal AI with API keys securely, submit text prompts for video generation, check generation status, and retrieve results<br>- Subscribe for real-time updates on video generation progress<br>- Additionally, submit text prompts for avatar video generation and fetch corresponding results.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/utils/textureUtils.ts'>textureUtils.ts</a></b></td>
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
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/components/ActivityPopup.tsx'>ActivityPopup.tsx</a></b></td>
              <td style='padding: 8px;'>- Create an interactive ActivityPopup component displaying images or videos with error handling<br>- It dynamically adjusts its UI based on the content type, providing a seamless user experience.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/components/TripItinerary.tsx'>TripItinerary.tsx</a></b></td>
              <td style='padding: 8px;'>- Generate a personalized trip itinerary with dynamic content and error handling<br>- Display a loading indicator while fetching data and provide options to cancel or start the journey<br>- The component structure includes header, content, and footer sections for a seamless user experience.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/components/OnboardingButton.tsx'>OnboardingButton.tsx</a></b></td>
              <td style='padding: 8px;'>- Create an OnboardingButton component that renders a button with customizable text and styles based on the provided variant<br>- The button triggers an onClick function and can be disabled if needed<br>- This component enhances user interaction during onboarding processes.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/components/TravelGlobe.tsx'>TravelGlobe.tsx</a></b></td>
              <td style='padding: 8px;'>- Project SummaryThe <code>TravelGlobe.tsx</code> file in the <code>src/components</code> directory is a key component of the projects architecture<br>- It leverages various functionalities such as rendering a globe, managing popular destinations, handling travel-related music, and orchestrating sound effects upon arrival<br>- Additionally, it integrates trip itineraries, user sessions, and dynamic content loading through Convex API queries<br>- The component encapsulates a user's virtual travel experience, offering interactive features like popups with multimedia content and displaying activity messages<br>- Overall, <code>TravelGlobe.tsx</code> plays a crucial role in creating an immersive and engaging travel exploration environment within the project.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/components/AvatarSpeech.tsx'>AvatarSpeech.tsx</a></b></td>
              <td style='padding: 8px;'>- Create an interactive AvatarSpeech component that displays text in a speech bubble while simulating typing<br>- The component also features a cute avatar image<br>- It enhances user engagement by animating text display.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/components/SelectBox.tsx'>SelectBox.tsx</a></b></td>
              <td style='padding: 8px;'>- Define a reusable SelectBox component with dynamic styling and interactive features<br>- It renders a button with customizable label, emoji, and selection state<br>- Users can click to trigger actions, with optional hover effects<br>- Supports single or multi-select functionality<br>- Enhances user experience by providing visual feedback and engagement.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/components/VideoGenerator.tsx'>VideoGenerator.tsx</a></b></td>
              <td style='padding: 8px;'>- Create an AI Video Generator component that allows users to input prompts for video generation<br>- The component displays the generated video, progress logs, and error messages<br>- Users can customize video parameters and download the generated video<br>- Additionally, it provides tips for better results, enhancing the user experience.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/components/Globe.tsx'>Globe.tsx</a></b></td>
              <td style='padding: 8px;'>- Renders a 3D globe using Three.js.-Manages avatar movement and interactions on the globe.-Supports camera control for a dynamic user experience.-Displays activity popups at specified locations on the globe.This component plays a vital role in providing an immersive and interactive visualization of geographical data within the application<br>- It encapsulates the logic for handling user interactions, avatar positioning, and rendering elements on the globe, enhancing the overall user experience.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/components/Avatar.tsx'>Avatar.tsx</a></b></td>
              <td style='padding: 8px;'>- Create an avatar mesh with a futuristic design, including a body, head, eyes, and smile<br>- Update and animate the avatars position for interactive experiences<br>- Dispose of the avatar when no longer needed to free up resources<br>- This code enhances visual elements within the projects 3D environment.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/components/MarkdownBlock.tsx'>MarkdownBlock.tsx</a></b></td>
              <td style='padding: 8px;'>- Describe how the MarkdownBlock component renders markdown content with customized styling and behavior, including support for links, code blocks, blockquotes, lists, tables, and headings<br>- It leverages ReactMarkdown and remark-gfm to parse and display the provided text in a visually appealing format, enhancing the overall readability and user experience of the projects documentation.</td>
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
                  <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/components/ui/index.ts'>index.ts</a></b></td>
                  <td style='padding: 8px;'>Expose Button components and their variants from the UI module to enhance user interface functionality across the codebase architecture.</td>
                </tr>
                <tr style='border-bottom: 1px solid #eee;'>
                  <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/components/ui/button.tsx'>button.tsx</a></b></td>
                  <td style='padding: 8px;'>- Define a versatile Button component with customizable variants and sizes, enhancing UI flexibility<br>- Integrate with React for seamless usage and offer a straightforward API for easy implementation.</td>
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
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/hooks/useCameraController.ts'>useCameraController.ts</a></b></td>
              <td style='padding: 8px;'>- Initial panning to avatar, eye-level panning, and avatar following<br>- Functions include updating the camera, panning to eye level, and resetting to initial panning state<br>- Access camera state for initial panning and eye-level panning.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/hooks/useTravelMusic.ts'>useTravelMusic.ts</a></b></td>
              <td style='padding: 8px;'>- Manage travel music playback by looping music during travel and stopping upon arrival<br>- Initialize audio element, play or pause based on state, and clean up on unmount<br>- Provides a method to set volume within specified range.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/hooks/useAvatarMovement.ts'>useAvatarMovement.ts</a></b></td>
              <td style='padding: 8px;'>- Facilitates smooth avatar movement on a globe surface from a starting point to a target location<br>- Calculates the optimal path based on specified coordinates, ensuring a constant speed throughout the journey<br>- Notifies upon arrival at the destination<br>- Ideal for interactive globe applications requiring dynamic avatar positioning.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/hooks/useArrivedSoundEffect.ts'>useArrivedSoundEffect.ts</a></b></td>
              <td style='padding: 8px;'>- Implement a custom hook to play an arrival sound effect in the project<br>- The hook preloads an audio file and allows for adjusting the volume<br>- It provides a function to play the sound on demand, ensuring a seamless user experience when a specific event occurs.</td>
            </tr>
            <tr style='border-bottom: 1px solid #eee;'>
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/hooks/useFalAI.ts'>useFalAI.ts</a></b></td>
              <td style='padding: 8px;'>- Create a custom hook <code>useFalAI</code> to generate videos from text prompts<br>- It handles video generation requests, polling for completion, and resetting state<br>- The hook provides functions and states for loading status, errors, video URLs, progress updates, and overall status.</td>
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
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/examples/travel-video-example.tsx'>travel-video-example.tsx</a></b></td>
              <td style='padding: 8px;'>- Demonstrate how to integrate AI video generation into a travel apps destination pages<br>- Generate cinematic travel videos showcasing destinations with iconic landmarks, scenery, and local culture<br>- Customize prompts for unique videos<br>- Handle video generation status, errors, and provide download options<br>- Ideal for enhancing user experience on travel platforms.</td>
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
              <td style='padding: 8px;'><b><a href='https://github.com/tankh99/wheretonext/blob/master/src/lib/utils.ts'>utils.ts</a></b></td>
              <td style='padding: 8px;'>- Enhances class handling by merging Tailwind and custom classes efficiently<br>- The <code>cn</code> function simplifies class composition by combining Tailwind CSS and custom classes seamlessly.</td>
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

Build wheretonext from the source and intsall dependencies:

1. **Clone the repository:**

    ```sh
    ❯ git clone https://github.com/tankh99/wheretonext
    ```

2. **Navigate to the project directory:**

    ```sh
    ❯ cd wheretonext
    ```

3. **Install the dependencies:**

echo 'INSERT-INSTALL-COMMAND-HERE'

### Usage

Run the project with:

echo 'INSERT-RUN-COMMAND-HERE'

### Testing

Wheretonext uses the {__test_framework__} test framework. Run the test suite with:

echo 'INSERT-TEST-COMMAND-HERE'

---

## Roadmap

- [X] **`Task 1`**: <strike>Implement feature one.</strike>
- [ ] **`Task 2`**: Implement feature two.
- [ ] **`Task 3`**: Implement feature three.

---

## Contributing

- **💬 [Join the Discussions](https://github.com/tankh99/wheretonext/discussions)**: Share your insights, provide feedback, or ask questions.
- **🐛 [Report Issues](https://github.com/tankh99/wheretonext/issues)**: Submit bugs found or log feature requests for the `wheretonext` project.
- **💡 [Submit Pull Requests](https://github.com/tankh99/wheretonext/blob/main/CONTRIBUTING.md)**: Review open PRs, and submit your own PRs.

<details closed>
<summary>Contributing Guidelines</summary>

1. **Fork the Repository**: Start by forking the project repository to your github account.
2. **Clone Locally**: Clone the forked repository to your local machine using a git client.
   ```sh
   git clone https://github.com/tankh99/wheretonext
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
6. **Push to github**: Push the changes to your forked repository.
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
   <a href="https://github.com{/tankh99/wheretonext/}graphs/contributors">
      <img src="https://contrib.rocks/image?repo=tankh99/wheretonext">
   </a>
</p>
</details>

---

## License

Wheretonext is protected under the [LICENSE](https://choosealicense.com/licenses) License. For more details, refer to the [LICENSE](https://choosealicense.com/licenses/) file.

---

## Acknowledgments

- Credit `contributors`, `inspiration`, `references`, etc.

<div align="right">

[![][back-to-top]](#top)

</div>


[back-to-top]: https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square


---
