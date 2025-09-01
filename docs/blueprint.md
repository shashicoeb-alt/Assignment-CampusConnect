# **App Name**: CampusConnect

## Core Features:

- School Data Entry: Form to input school details including name, address, city, state, contact, email, and image.
- Image Upload: Handle local image uploads to public/schoolImages/ using multer.
- Data Storage: Store school data in a MySQL database with fields for name, address, city, state, contact, email, and image path.
- School Display: Display schools in a grid layout with school name, address, city, and image.
- Form Validation: Use react-hook-form to validate form fields, including email, contact, and image types.
- API Endpoints: Create API endpoints to add new schools (/api/addSchool) and retrieve schools (/api/getSchools).
- Content Enrichment Tool: AI tool will incorporate additional details such as the meaning of the school's name or details on its founding principles or significance from public sources using LLMs.

## Style Guidelines:

- Primary color: Indigo (#4B0082) for a professional and trustworthy feel, reminiscent of academic environments. Hex codes can be copied directly into code.
- Background color: Very light lavender (#F0F8FF) to provide a soft, clean backdrop that doesn't distract from the content. Hex codes can be copied directly into code.
- Accent color: Gold (#FFD700) to highlight key elements and calls to action, adding a touch of prestige and importance. Hex codes can be copied directly into code.
- Body font: 'PT Sans' (sans-serif) for body text to ensure readability and a modern, accessible look.
- Headline font: 'Space Grotesk' (sans-serif) for a computerized, techy, scientific feel.
- Use simple, clear icons for form fields and school details to enhance usability.
- Responsive grid layout for school display, adapting to mobile and desktop screens.