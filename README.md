# Task Manager Dashboard

A task management dashboard built with Vue 3, TypeScript, Pinia, and Tailwind CSS. Supports user registration/login, full task CRUD (create, read, update, delete), and task filtering. Includes both English and Persian (RTL) UI.

## 🔗 Live Demo
[Add your deployed link here]

## 🖼️ Screenshots
![Dashboard main view](./project-screenshots/AddTask-Feature.png)
![Dashboard main view](./project-screenshots/DesktopResol-FullScreen.png)
![Dashboard main view](./project-screenshots/EditTask-Feature.png)
![Dashboard main view](./project-screenshots/FilterTask-Feature.png)
![Dashboard main view](./project-screenshots/MobileResol-FullScreen.png)


## 🛠️ Tech Stack
- Vue 3 (Composition API)
- TypeScript
- Pinia (state management)
- Tailwind CSS
- Vite

## ✨ Features
- User registration & login (demo auth — see Limitations below)
- Create, read, update, and delete tasks
- Filter tasks by status
- Full RTL support for Persian language
- Responsive design

## 🧠 Technical Notes
- **State management:** Used Pinia's Setup Store syntax for a more composable, TypeScript-friendly store structure.
- **CORS:** Resolved cross-origin issues in development using a Vite proxy configuration instead of modifying the API.
- **RTL support:** Implemented full layout mirroring (left/right swap), not just text-direction flipping.

## ⚠️ Limitations
This is a portfolio/demo project using a fake API. Authentication is handled via `localStorage` for demo purposes only — it is **not** secure for production. A real implementation would require a backend with hashed passwords and httpOnly cookie-based sessions.

## 🚀 Run Locally
```bash
git clone https://github.com/Sina-Barzegar/Task-Manager-Dashboard.git
cd admin-dash
npm install
npm run dev
```


---

# داشبورد مدیریت تسک (Persian - فارسی)

یک داشبورد مدیریت تسک ساخته‌شده با Vue 3، TypeScript، Pinia و Tailwind CSS. شامل ثبت‌نام و ورود کاربر، عملیات کامل CRUD روی تسک‌ها (افزودن، نمایش، ویرایش، حذف) و فیلتر کردن تسک‌هاست. رابط کاربری هم به فارسی (RTL) و هم انگلیسی موجوده.

## 🔗 دموی زنده
[لینک نسخه‌ی دیپلوی‌شده رو اینجا بذار]

## 🖼️ اسکرین‌شات
![Dashboard main view](./project-screenshots/AddTask-Feature.png)
![Dashboard main view](./project-screenshots/DesktopResol-FullScreen.png)
![Dashboard main view](./project-screenshots/EditTask-Feature.png)
![Dashboard main view](./project-screenshots/FilterTask-Feature.png)
![Dashboard main view](./project-screenshots/MobileResol-FullScreen.png)

## 🛠️ تکنولوژی‌ها
- Vue 3 (Composition API)
- TypeScript
- Pinia (مدیریت state)
- Tailwind CSS - Css(less)
- Vite

## ✨ امکانات
- ثبت‌نام و ورود کاربر (احراز هویت دمو با LocalStorage چون احراز هویت واقعی نیاز به بک اند داره)
- افزودن، نمایش، ویرایش و حذف تسک‌ها یا همان CRUD
- فیلتر کردن تسک‌ها بر اساس وضعیت(انجام شده | در صف انجام)
- پروژه هم نسخه فارسی داره هم انگلیسی
- طراحی واکنش‌گرا (Responsive)

## 🧠 نکات فنی
- همه تسک ها از API فیک گرفته شده ، وقتی تسک ها تغییر میکنن مثل ویرایش یا حذف یا افزودن تسک ، بعد از رفرش صفحه به همون حالت اصلی و اولیه که از api میان برمیگردن.
- از بین صفحات سایت فقط صفحه dashboard که صفحه اصلی هم به حساب میاد طراحی شده ، بقیه فقط هدر و فوتر دارن
- هنگام ثبت نام ، اطلاعات درون local storage ذخیره میشه که هنگام ورود هم بررسی میشه که اطلاعات اونجا هستن یا نه.


## ⚠️ محدودیت‌ها
این پروژه یک نمونه‌کار (دمو) با fake API هست. احراز هویت با `localStorage` فقط برای هدف دمو پیاده‌سازی شده و **برای production امن نیست**. پیاده‌سازی واقعی نیاز به بک‌اند با پسورد هش‌شده و دارد.

## 🚀 اجرای محلی پروژه
```bash
git clone https://github.com/Sina-Barzegar/Task-Manager-Dashboard.git
cd admin-dash
npm install
npm run dev
```
