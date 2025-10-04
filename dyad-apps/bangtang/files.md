.
├── README.md
├── TODO.md
├── app
│   ├── access-denied
│   │   └── page.tsx
│   ├── account
│   │   ├── layout.tsx
│   │   ├── orders
│   │   │   └── page.tsx
│   │   ├── page.tsx
│   │   └── profile
│   │       └── page.tsx
│   ├── admin
│   │   ├── banners
│   │   │   ├── [id]
│   │   │   │   └── edit
│   │   │   │       └── page.tsx
│   │   │   ├── new
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── broadcast
│   │   │   ├── actions.ts
│   │   │   └── page.tsx
│   │   ├── categories
│   │   │   ├── [id]
│   │   │   │   └── edit
│   │   │   │       └── page.tsx
│   │   │   ├── actions.ts
│   │   │   ├── loading.tsx
│   │   │   ├── new
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── customers
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   ├── loading.tsx
│   │   ├── orders
│   │   │   ├── [id]
│   │   │   │   └── page.tsx
│   │   │   ├── actions.ts
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── page.tsx
│   │   ├── payment-settings
│   │   │   └── page.tsx
│   │   ├── products
│   │   │   ├── [id]
│   │   │   │   └── edit
│   │   │   │       └── page.tsx
│   │   │   ├── actions.ts
│   │   │   ├── loading.tsx
│   │   │   ├── new
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── promotions
│   │   │   └── page.tsx
│   │   └── settings
│   │       └── page.tsx
│   ├── api
│   │   ├── account
│   │   │   ├── orders
│   │   │   │   └── route.ts
│   │   │   └── profile
│   │   │       └── route.ts
│   │   ├── admin
│   │   │   ├── banners
│   │   │   │   ├── [id]
│   │   │   │   │   └── route.ts
│   │   │   │   └── route.ts
│   │   │   ├── categories
│   │   │   │   ├── [id]
│   │   │   │   │   └── route.ts
│   │   │   │   └── route.ts
│   │   │   ├── payment-settings
│   │   │   │   └── route.ts
│   │   │   ├── products
│   │   │   │   ├── [id]
│   │   │   │   │   └── route.ts
│   │   │   │   └── route.ts
│   │   │   ├── settings
│   │   │   │   └── route.ts
│   │   │   ├── upload
│   │   │   │   └── route.ts
│   │   │   └── users
│   │   │       └── route.ts
│   │   ├── auth
│   │   │   ├── [...nextauth]
│   │   │   │   └── route.ts
│   │   │   ├── login-notification
│   │   │   │   └── route.ts
│   │   │   └── register
│   │   │       └── route.tsx
│   │   ├── categories
│   │   │   └── route.ts
│   │   ├── orders
│   │   │   └── create
│   │   │       └── route.tsx
│   │   └── products
│   │       └── [slug]
│   │           └── route.ts
│   ├── auth
│   │   └── actions.ts
│   ├── best-sellers
│   │   ├── loading.tsx
│   │   └── page.tsx
│   ├── careers
│   │   └── page.tsx
│   ├── cart
│   │   └── page.tsx
│   ├── categories
│   │   ├── [slug]
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── loading.tsx
│   │   └── page.tsx
│   ├── checkout
│   │   └── page.tsx
│   ├── contact-us
│   │   └── page.tsx
│   ├── forgot-password
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── login
│   │   └── page.tsx
│   ├── our-story
│   │   └── page.tsx
│   ├── page.tsx
│   ├── products
│   │   ├── [slug]
│   │   │   └── page.tsx
│   │   ├── loading.tsx
│   │   └── page.tsx
│   ├── reset-password
│   │   └── [token]
│   │       └── page.tsx
│   ├── search
│   │   ├── loading.tsx
│   │   └── page.tsx
│   ├── signup
│   │   └── page.tsx
│   └── terms-and-conditions
│       └── page.tsx
├── auth.config.ts
├── auth.ts
├── components.json
├── email-handler
│   ├── package.json
│   └── server.js
├── lib
│   ├── email.ts
│   ├── prisma.ts
│   └── utils.ts
├── middleware.ts
├── next-env.d.ts
├── next.config.mjs
├── package.json
├── postcss.config.js
├── prisma
│   ├── schema.prisma
│   └── seed.ts
├── public
│   ├── favicon.ico
│   ├── placeholder.svg
│   └── robots.txt
├── server
│   └── index.js
├── src
│   ├── components
│   │   ├── Footer.tsx
│   │   ├── account
│   │   │   └── AccountSidebarNav.tsx
│   │   ├── admin
│   │   │   ├── BannerForm.tsx
│   │   │   ├── CategoryActions.tsx
│   │   │   ├── InitializeOrderButton.tsx
│   │   │   ├── OrderActions.tsx
│   │   │   ├── OrderStatusUpdater.tsx
│   │   │   ├── ProductActions.tsx
│   │   │   └── Search.tsx
│   │   ├── auth
│   │   │   └── auth-form.tsx
│   │   ├── cart-icon.tsx
│   │   ├── checkout
│   │   │   └── OrderSuccessAnimation.tsx
│   │   ├── emails
│   │   │   ├── BroadcastEmail.tsx
│   │   │   ├── LoginNotificationEmail.tsx
│   │   │   ├── OrderConfirmationEmail.tsx
│   │   │   ├── OrderDeliveryEmail.tsx
│   │   │   ├── OrderStatusUpdateEmail.tsx
│   │   │   ├── PasswordResetEmail.tsx
│   │   │   ├── ProductDeliveryEmail.tsx
│   │   │   └── WelcomeEmail.tsx
│   │   ├── header.tsx
│   │   ├── landing
│   │   │   ├── BestSellersSection.tsx
│   │   │   ├── CategoryCardNew.tsx
│   │   │   ├── FeaturedProductsSection.tsx
│   │   │   ├── HeroBanner.tsx
│   │   │   ├── JustForYouSection.tsx
│   │   │   ├── LandingPageSkeleton.tsx
│   │   │   ├── ProductCardNew.tsx
│   │   │   └── TopCategoriesSection.tsx
│   │   ├── logo.tsx
│   │   ├── made-with-dyad.tsx
│   │   ├── main-nav.tsx
│   │   ├── mobile-nav.tsx
│   │   ├── providers.tsx
│   │   ├── search
│   │   │   └── SearchPageClient.tsx
│   │   ├── skeletons
│   │   │   ├── AdminDashboardSkeleton.tsx
│   │   │   ├── AdminTableSkeleton.tsx
│   │   │   ├── CategoryGridSkeleton.tsx
│   │   │   ├── PageSkeleton.tsx
│   │   │   ├── ProductDetailSkeleton.tsx
│   │   │   └── ProductGridSkeleton.tsx
│   │   ├── theme-provider.tsx
│   │   ├── ui
│   │   │   ├── alert-dialog.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── carousel.tsx
│   │   │   ├── checkbox.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── select.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── sheet.tsx
│   │   │   ├── sonner.tsx
│   │   │   ├── table.tsx
│   │   │   └── textarea.tsx
│   │   └── user-nav.tsx
│   ├── context
│   │   └── CartContext.tsx
│   └── lib
│       └── r2.ts
├── tailwind.config.ts
├── test-login.js
├── test-register.js
├── tsconfig.json
├── types
│   └── next-auth.d.ts
└── vercel.json