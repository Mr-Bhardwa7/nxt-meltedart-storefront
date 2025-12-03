# Quick Start Guide - AuraGlow Fragrance Candles Storefront

## 🚀 Get Started in 3 Steps

### Step 1: Start Your Medusa Backend

You need a running Medusa backend server before starting the storefront.

**Option A: Create New Backend**

```bash
npx create-medusa-app@latest
```

**Option B: Start Existing Backend**

```bash
cd your-medusa-backend
yarn dev
```

Backend should be running on: `http://localhost:9000`

---

### Step 2: Configure Environment

In the storefront directory:

```bash
cd /app/medusa-storefront

# Copy environment template
cp .env.template .env.local

# Edit .env.local with your settings
nano .env.local
```

**Required Environment Variables:**

```env
NEXT_PUBLIC_MEDUSA_BACKEND_URL=http://localhost:9000
NEXT_PUBLIC_BASE_URL=http://localhost:8000
NEXT_PUBLIC_DEFAULT_REGION=us

# Optional: Stripe for payments
NEXT_PUBLIC_STRIPE_KEY=your_stripe_publishable_key
```

---

### Step 3: Install & Run

```bash
# Install dependencies
yarn install

# Start development server
yarn dev
```

Open your browser: **http://localhost:8000**

---

## ✨ What You'll See

### 🎨 Beautiful Modern Design

- Warm cream and sage green color palette
- Smooth animations and hover effects
- Professional product cards with ratings
- Elegant navigation and footer

### 🕯️ Perfect for Candle Business

- Natural, organic aesthetic
- Premium feel matching artisan quality
- Trust indicators (100% Natural, Eco-Friendly)
- Customer testimonials section

### 📱 Fully Responsive

- Mobile-first design
- Works on all screen sizes
- Touch-optimized interactions

---

## 📋 Initial Setup Checklist

### In Medusa Admin (http://localhost:9000/app)

1. **Create Products**

   - [ ] Add your candle products
   - [ ] Upload product images (high quality recommended)
   - [ ] Set prices
   - [ ] Add descriptions

2. **Configure Regions**

   - [ ] Set up your regions (US, EU, etc.)
   - [ ] Configure currencies
   - [ ] Set tax rates

3. **Create Collections**

   - [ ] Seasonal Collection
   - [ ] Best Sellers
   - [ ] New Arrivals
   - [ ] Any themed collections

4. **Set Up Categories** (Optional)

   - [ ] By Scent (Floral, Citrus, Woody, etc.)
   - [ ] By Size
   - [ ] By Occasion

5. **Configure Shipping**

   - [ ] Add shipping options
   - [ ] Set rates
   - [ ] Define regions

6. **Payment Setup** (Optional for testing)
   - [ ] Configure Stripe
   - [ ] Add test API keys
   - [ ] Test checkout flow

---

## 🎯 Key Features Implemented

### Homepage

- ✅ Hero section with gradient background
- ✅ Featured product collections
- ✅ Features showcase (4 benefits)
- ✅ Customer testimonial
- ✅ Trust indicators
- ✅ Newsletter signup

### Navigation

- ✅ Sticky header with blur effect
- ✅ Modern "AuraGlow" branding
- ✅ Cart with badge indicator
- ✅ Account and shop links
- ✅ Mobile menu ready

### Product Cards

- ✅ Hover zoom effect on images
- ✅ Quick view overlay
- ✅ Star ratings display
- ✅ Price formatting
- ✅ Smooth animations

### Footer

- ✅ Newsletter subscription
- ✅ Social media links
- ✅ Category/collection links
- ✅ Help section
- ✅ Brand story

### Cart

- ✅ Dropdown preview
- ✅ Item count badge
- ✅ Quick cart management
- ✅ Subtotal display

---

## 🎨 Brand Guidelines

### Color Palette

```
Primary:    #A8B5A0 (Sage Green)
Secondary:  #D4A574 (Terracotta)
Background: #F8F6F2 (Cream)
Text:       #2C2C2C (Charcoal)
Muted:      #737373 (Gray)
```

### Brand Name

**AuraGlow**

- "Aura" in charcoal
- "Glow" in sage green
- Can be customized in nav component

### Typography

- **Font**: Inter
- **Weights**: Light (300), Regular (400), Medium (500), Semibold (600)

---

## 🔧 Customization Tips

### Change Brand Name

Edit: `src/modules/layout/templates/nav/index.tsx`

```tsx
<span className="text-[#2C2C2C]">YourBrand</span>
<span className="text-[#A8B5A0] font-medium">Name</span>
```

### Update Hero Text

Edit: `src/modules/home/components/hero/index.tsx`

```tsx
<Heading>Your Custom Headline</Heading>
<p>Your custom description</p>
```

### Change Colors

Edit: `tailwind.config.js` or use color classes:

```tsx
className = "bg-[#YOUR_COLOR]"
```

### Add More Features

Edit: `src/app/[countryCode]/(main)/page.tsx`
Add more feature boxes in the features section.

---

## 🚨 Troubleshooting

### Products Not Showing

- ✅ Verify Medusa backend is running
- ✅ Check products are published
- ✅ Ensure products assigned to region
- ✅ Check browser console for errors

### Styles Not Loading

```bash
rm -rf .next
yarn dev
```

### Port Already in Use

```bash
# Use different port
yarn dev -p 3000
```

### Backend Connection Error

- ✅ Verify `NEXT_PUBLIC_MEDUSA_BACKEND_URL` in `.env.local`
- ✅ Check backend is running on correct port
- ✅ Test backend: `curl http://localhost:9000/health`

---

## 📚 Documentation

- **Design Updates**: See `DESIGN_UPDATES.md`
- **Testing Guide**: See `TESTING_GUIDE.md`
- **Medusa Docs**: https://docs.medusajs.com
- **Next.js Docs**: https://nextjs.org/docs

---

## 🎯 Next Steps

### Phase 1: Content (Now)

1. Add real product data
2. Upload product images
3. Create collections
4. Write product descriptions

### Phase 2: Configuration

1. Set up payment gateway (Stripe)
2. Configure shipping options
3. Add regions and currencies
4. Set up email templates

### Phase 3: Enhancement

1. Add customer reviews
2. Implement wishlist
3. Add search functionality
4. Create blog/content section

### Phase 4: Launch

1. Run full testing (see TESTING_GUIDE.md)
2. Set up analytics
3. Configure domain
4. Deploy to production

---

## 💡 Tips for Success

### Product Photography

- Use high-quality, well-lit photos
- Show products from multiple angles
- Include lifestyle/ambiance shots
- Maintain consistent style

### Product Descriptions

- Highlight unique features
- Describe the scent profile
- Include burn time and size
- Mention eco-friendly materials

### Collections Strategy

- Seasonal collections (Winter, Summer, etc.)
- Scent families (Floral, Fresh, Warm, etc.)
- Best sellers
- New arrivals
- Gift sets

### SEO Best Practices

- Descriptive product titles
- Detailed meta descriptions
- Alt text on images
- Structured data markup

---

## 🎉 You're Ready!

Your modern fragrance candle storefront is ready to go. The design is optimized for:

- ✨ Premium feel
- 🌿 Natural, organic aesthetic
- 🛍️ Easy shopping experience
- 📱 Mobile-first design
- ⚡ Fast performance

**Happy Selling!** 🕯️

---

## 📞 Need Help?

- Check the testing guide for common issues
- Review Medusa documentation
- Verify environment variables
- Check browser console for errors

For design modifications, all components are in:

- `src/modules/` - UI components
- `src/app/` - Pages and layouts
- `src/styles/globals.css` - Global styles
