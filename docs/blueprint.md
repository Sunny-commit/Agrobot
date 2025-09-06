# **App Name**: AgriBot Sentinel

## Core Features:

- User Authentication: Secure user authentication with Google Sign-in for admins and Phone OTP for farmers. Add role-based access control (RBAC) so farmers see only their field/bot data, while admins can see everything.
- Live Bot Camera Feed: Display live video stream from the Raspberry Pi bot using an embedded iframe. Store the stream URL in Firebase DB so it can be updated remotely. Add a “Connection Status” indicator (green = live, red = offline).
- Real-time Sensor Data: Fetch and display real-time temperature and humidity data from Firebase Realtime Database using gauge charts. Add last updated timestamp and show trend line (past 24h) with Chart.js / Recharts.
- Infected Plant Coordinates: Display infected plant coordinates on a map view using Google Maps API or Leaflet.js. Use color-coded severity markers (green = low, yellow = medium, red = high infection). Clicking a marker shows: plant ID, infection severity, recommended spray amount.
- Bot Status Panel: Display real-time bot status including current row position, pesticide tank level, and spraying status. Show progress bar for tank level. Add a “Bot Path Visualization” → show which rows are completed vs pending.
- Notifications: Send push notifications to users when pesticide tank is low or spraying task is completed. Use Firebase Cloud Messaging (FCM) for mobile/web push. Add local browser notifications fallback. Allow farmer to set custom alerts (e.g., notify if humidity > 80%).
- Data Management: Generate irrigation/pesticide suggestions. Store historical sensor readings in Firestore for analytics. Integrate with OpenWeather API to adjust recommendations. Simple AI rule engine (Gemini / Genkit) → “If humidity > 70% & infection = high -> recommend spraying early morning.”

## Style Guidelines:

- Primary color: Forest Green (#388E3C) to evoke a sense of nature and growth.
- Background color: Light Green (#F1F8E9), a very desaturated version of forest green to give a calm and clean base.
- Accent color: Golden Yellow (#FDD835) for highlighting important information and calls to action. Analogous to Forest Green and contrasting against the background.
- Body and headline font: 'PT Sans', a humanist sans-serif for a modern yet approachable feel.
- Use clear and simple icons to represent sensor data, bot status, and notifications.  Icons → use Lucide React or Heroicons (simple + professional).
- Card-based layout with a responsive design, optimized for both desktop and mobile devices, using TailwindCSS or Bootstrap grid system.
- Subtle animations for data updates and status changes to enhance user experience. Animations → Framer Motion (smooth updates when data changes).