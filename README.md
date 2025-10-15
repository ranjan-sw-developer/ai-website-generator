# 🌐 AI Website Generator

> **Generate, Edit, and Explore designs with AI — and export production-ready code instantly.**

![AI Website Generator Screenshot](./Screenshot%202025-10-15%20110544.png)
![AI Website Generator Editor](./Screenshot%202025-10-15%20110801.png)

---

## 🚀 Overview

**AI Website Generator** is an intelligent web design assistant built with modern web technologies.  
It allows users to **describe** a web page design in natural language, and instantly **generate** responsive UI layouts using **AI**.  
Users can **edit**, **customize**, and **export** the generated HTML/CSS/JS code directly from the editor.

---

## 🧠 Features

✅ **AI-Powered UI Generation** – Describe your design idea in plain text and get instant results.  
✅ **Live Editing Playground** – Modify design properties like font, colors, padding, and more visually.  
✅ **Code Export** – Download clean, ready-to-use code for your projects.  
✅ **Project Management** – Create and organize multiple design projects.  
✅ **Modern UI** – Sleek, responsive, and minimal interface built with Tailwind + shadcn.  
✅ **Authentication & Credits** – Secure user access powered by Clerk.  
✅ **Media Handling** – Image uploads and rendering with ImageKit.  
✅ **Database & ORM** – Drizzle for type-safe schema and migrations.

---

## 🧩 Tech Stack

| Layer                    | Technology                    |
| ------------------------ | ----------------------------- | --------------------------------------- |
| **Frontend**             | Next.js 14, React, TypeScript |
| **Styling**              | Tailwind CSS, shadcn/ui       |
| **Auth**                 | Clerk                         |
| **Storage / Media**      | ImageKit                      |
| **Database**             | Drizzle ORM                   |
| **AI / Code Generation** | Openrouter                    | google/gemini-2.5-flash-preview-09-2025 |

---

## 📸 Screenshots

### Workspace Dashboard

Users can create and manage projects, describe page ideas, and generate designs instantly.  
![Workspace Screenshot](./Screenshot%202025-10-15%20110548.png)

### Playground Editor

Fine-tune your generated UI using visual tools and instantly export your code.  
![Playground Screenshot](./Screenshot%202025-10-15%20110801.png)

---

## 🧰 Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/ranjan-sw-developer/ai-website-generator.git
cd ai-website-generator

### 2️⃣ Install Dependencies

npm install
# or
yarn install

### 3️⃣ Set Up Environment Variables

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
CLERK_SECRET_KEY=your_clerk_secret
NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT=your_imagekit_endpoint
NEXT_PUBLIC_IMAGEKIT_PRIVATE_KEY=your_private_key
NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY=your_private_key
DATABASE_URL=your_database_url
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
OPEN_ROUTER_API_KEY=your_open_router_api_key


### 4️⃣ Run the Development Server

npm run dev


## 💾 Database Migration (Drizzle)

npx drizzle-kit push


## 📦 Build for Production

npm run build
npm run start


```
