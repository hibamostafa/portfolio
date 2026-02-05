# Portfolio Website  Application

## 🎉 عن المشروع

موقع بورتفوليو شامل يعرض مهارتي وتجاربي، وقد قمت بـ:

✅ **بناء موقع ويب احترافي** - Website متكامل مع Firebase بتصميم عصري وحديث  

### تقنيات المشروع:
- **Frontend Website**: React + TypeScript + Tailwind CSS + Firebase
- **Build Tool**: Vite (Website)
- **UI Components**: shadcn/ui (Website)
- **Deployment**: Vercel (Website)

## 📁 هيكل المشروع

```
├── src/                    # Website source code
│   ├── components/        # React components
│   ├── lib/
│   │   └── firebase/     # Firebase configuration & utilities
│   └── pages/            # Page components
├── web-app/            # Flutter Web application
│   ├── lib/
│   │   ├── screens/     # App screens
│   │   ├── services/    # Firebase services
│   │   └── models/      # Data models
│   └── pubspec.yaml     # Flutter dependencies
└── package.json          # Website dependencies
```

## 🚀 البدء السريع

### للموقع (Website):
```bash
# تثبيت الحزم
npm install

# إعداد Firebase
# انسخ ملف .env.example إلى .env واملأ بيانات Firebase

# تشغيل المشروع
npm run dev
```

### للتطبيق (WEB App):
```bash
cd mobile-app

# تثبيت الحزم
flutter pub get

# إعداد Firebase
# راجع ملف mobile-app/FIREBASE_SETUP.md

# تشغيل التطبيق
flutter run
```

## Project info

**URL**: https://lovable.dev/projects/c69323a6-4037-4d5f-9cc8-7c0719fd963c

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/c69323a6-4037-4d5f-9cc8-7c0719fd963c) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/c69323a6-4037-4d5f-9cc8-7c0719fd963c) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
