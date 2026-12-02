# GrowBiz

GrowBiz is a responsive business website built with React and Vite. Its contact
form submits to a Vercel serverless function, which validates the submission
and stores it in MongoDB using Mongoose.

## Project structure

```text
growbiz/
├── api/
│   └── contact.js             # Contact API and MongoDB persistence
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   └── Services.jsx
│   ├── App.jsx                # Page composition
│   ├── index.css              # Global styles and responsive layout
│   └── main.jsx               # React entry point
├── .env.local                 # Local secrets; ignored by Git
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── vercel.json                # Vercel build and output configuration
└── vite.config.js
```

Generated files and folders such as `node_modules/`, `dist/`, and `.vercel/`
are excluded from the repository.

## Technologies

- React 18 and Vite 6 for the frontend and development build
- CSS for responsive styling
- Lucide React for interface icons
- Vercel Functions for the `/api/contact` endpoint
- Mongoose 8 and MongoDB Atlas for contact storage

## Requirements

- Node.js and npm
- A MongoDB database/Atlas cluster and connection URI
- Vercel CLI for local full-stack testing and deployment

## Local development

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create or edit `.env.local` in the project root and set your MongoDB URI:

   ```dotenv
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
   ```

   Keep the real URI private. `.env.local` is ignored by Git.

3. Authenticate and link the Vercel project if needed:

   ```sh
   npx vercel login
   npx vercel link
   ```

4. Start the frontend and API together:

   ```sh
   npm run dev:vercel
   ```

`npm run dev` starts Vite's frontend only; it does not serve the Vercel API
function.

## Contact API

`POST /api/contact` accepts JSON containing `name`, `email`, `subject`, and
`message`. The function validates the fields, connects to MongoDB, and stores a
contact record with a creation timestamp. It returns `201` on success, `400`
for invalid input, and `500` if storage fails. Other methods receive `405`.

The form stores submissions in MongoDB; it does not send email notifications.

## Build and preview

Create and preview a production build:

```sh
npm run build
npm run preview
```

## Deploy to Vercel

1. Import the GitHub repository into Vercel.
2. Add `MONGODB_URI` in the Vercel project's **Settings → Environment Variables**
   for each environment you use (Production and Preview, as applicable).
   `.env.local` is only for local development and is not included in deployments.
3. Ensure your MongoDB network access rules permit connections from the Vercel
   deployment.
4. Deploy. `vercel.json` configures the Vite build command and `dist` output;
   Vercel deploys `api/contact.js` as a serverless function.

## Validation

The production build has been verified with `npm run build`. A read-only MongoDB
connection ping has also succeeded. No test contact record was written.
