# ساختار پروژه MyAina

## ساختار Sections

پروژه دارای یک ساختار فولدربندی منظم و دسته‌بندی شده است:

```
src/sections/
├── home/                    # صفحات اصلی و لندینگ
│   ├── landing-view.jsx    # صفحه اصلی با 3 آینه
│   └── index.js
│
├── intro/                   # صفحات معرفی مسیرها
│   ├── friends-intro-view.jsx
│   ├── partner-intro-view.jsx
│   ├── relationship-intro-view.jsx
│   └── index.js
│
├── invite/                  # صفحات دعوت‌نامه
│   ├── friend-invite-view.jsx
│   ├── partner-knowing-invite-view.jsx
│   ├── partner-analysis-invite-view.jsx
│   └── index.js
│
├── assessment/              # صفحات ارزیابی و نتایج
│   ├── quiz-view.jsx
│   ├── results-view.jsx
│   ├── friends-view.jsx
│   └── index.js
│
├── admin/                   # پنل ادمین
│   └── ...
│
├── auth/                    # احراز هویت
│   └── ...
│
└── profile/                 # پروفایل کاربر
    └── ...
```

## قوانین فولدربندی

### 1. دسته‌بندی بر اساس مفهوم
هر دسته از صفحات در یک فولدر جداگانه قرار می‌گیرند:
- **home**: صفحات ورودی و اصلی
- **intro**: صفحات معرفی و توضیح مسیرها
- **invite**: صفحات دعوت کاربران (دوست، پارتنر)

### 2. Export Pattern
هر فولدر باید یک `index.js` داشته باشد که همه view ها را export کند:

```javascript
// src/sections/home/index.js
export * from './landing-view';

// src/sections/intro/index.js
export * from './friends-intro-view';
export * from './partner-intro-view';
export * from './relationship-intro-view';

// src/sections/invite/index.js
export * from './friend-invite-view';
export * from './partner-knowing-invite-view';
export * from './partner-analysis-invite-view';
```

### 3. Import Pattern
هنگام import، از نام فولدر استفاده کنید:

```javascript
// ✅ درست
import { LandingView } from 'src/sections/home';
import { FriendsIntroView } from 'src/sections/intro';
import { FriendInviteView } from 'src/sections/invite';

// ❌ اشتباه  
import { LandingView } from 'src/sections/home/landing-view';
```

## مسیرها (Routes)

```
/dashboard                              → LandingView (صفحه اصلی)
/paths/landing                          → LandingView
/paths/friends-intro                    → FriendsIntroView
/paths/partner-intro                    → PartnerIntroView
/paths/relationship-intro               → RelationshipIntroView
/paths/friend-invite?name=علی           → FriendInviteView
/paths/partner-knowing-invite?name=... → PartnerKnowingInviteView
/paths/partner-analysis-invite?...      → PartnerAnalysisInviteView
```

## نامگذاری فایل‌ها

### Pattern: `{feature}-{type}.jsx`
- **feature**: نام ویژگی (landing, friends-intro, friend-invite)
- **type**: نوع فایل (view, dialog, modal)

مثال‌ها:
- `landing-view.jsx`
- `friends-intro-view.jsx`
- `friend-invite-view.jsx`

## اصول کلی

1. **یک فولدر = یک مفهوم**: هر فولدر باید یک دسته منطقی از صفحات مرتبط را نگه دارد
2. **index.js اجباری**: هر فولدر باید index.js داشته باشد
3. **نامگذاری معنادار**: نام فولدرها باید کوتاه، واضح و انگلیسی باشند
4. **Flat structure**: در صورت امکان از nested folders عمیق خودداری کنید
5. **Co-location**: فایل‌های مرتبط را در کنار هم نگه دارید

## مثال افزودن صفحه جدید

اگر می‌خواهید یک صفحه "About" اضافه کنید:

1. اگر دسته جدید است:
```bash
mkdir src/sections/about
touch src/sections/about/about-view.jsx
touch src/sections/about/index.js
```

2. اگر به دسته موجود تعلق دارد:
```bash
touch src/sections/home/about-view.jsx
```

3. Export در index.js:
```javascript
// src/sections/home/index.js
export * from './landing-view';
export * from './about-view';  // ✅ اضافه شد
```

4. ایجاد مسیر در app:
```bash
mkdir src/app/about
touch src/app/about/page.jsx
```

```javascript
// src/app/about/page.jsx
import { AboutView } from 'src/sections/home';

export default function Page() {
  return <AboutView />;
}
```

## توجه

- همیشه از `src/sections/{folder}` برای import استفاده کنید
- فایل‌های `-view.jsx` را مستقیم import نکنید
- هر view باید در یک فولدر مناسب قرار گیرد
- از ایجاد فولدرهای تک‌فایلی خودداری کنید
