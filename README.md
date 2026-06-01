# Veda Restaurant Website

## 📋 Project Overview

A modern, professional restaurant website for Veda Restaurant featuring a beautiful UI with all essential features for a dining establishment.

## ✨ Features Included

### Core Sections
- **Hero Section** - Eye-catching banner with call-to-action buttons
- **About Us** - Restaurant description with feature highlights
- **Signature Dishes** - Showcase of popular menu items
- **Interactive Menu** - Filterable menu with categories (Starters, Main Course, Beverages, Desserts)
- **Photo Gallery** - Beautiful image gallery with smooth hover effects
- **Why Choose Us** - Key differentiators and benefits
- **Events & Celebrations** - Booking options for special occasions
- **Customer Reviews** - 5-star ratings and testimonials
- **Reservation System** - Table booking form and modal
- **Contact Information** - Location, phone, email, hours, and Google Maps
- **Special Offers** - Promotional deals section

### Interactive Features
✅ Mobile-responsive design (works on all devices)
✅ Smooth scrolling navigation
✅ Menu filtering by category
✅ Reservation form with validation
✅ WhatsApp integration for orders and reservations
✅ Smooth animations and transitions
✅ Scroll-triggered animations
✅ Image lazy loading support
✅ Modern color scheme and typography
✅ Hamburger menu for mobile devices

## 📁 File Structure

```
Veda Restaurant/
├── index.html          # Main HTML file (all HTML content)
├── index.css           # Stylesheet (all CSS styling)
├── script.js           # JavaScript (all interactivity)
└── README.md           # This file
```

## 🚀 How to Use

1. **Open the Website**
   - Simply double-click `index.html` to open in your default browser
   - Or right-click → Open with → Your preferred browser

2. **View in Different Browsers**
   - Google Chrome (Recommended)
   - Mozilla Firefox
   - Safari
   - Edge

3. **Mobile Testing**
   - Open index.html on your phone/tablet
   - Or use browser DevTools (F12) → Toggle Device Toolbar

## 🎨 Customization Guide

### Update Restaurant Information
Edit `index.html` and replace these placeholders:

- **Phone Numbers**: Search for "+91 XXXXX XXXXX"
- **Email**: info@restaurant.com
- **Address**: "123 Food Street, City"
- **Hours**: "11:00 AM – 11:00 PM"

### Add Real Images
Replace placeholder image URLs with your own:
- Find lines with `img src="https://images.unsplash.com/..."`
- Replace with your own image URLs or local file paths

### Update WhatsApp Number
In `script.js`, update this line:
```javascript
const phoneNumber = "919876543210"; // Replace with your actual number
```

### Modify Colors & Fonts
Edit CSS variables in `index.css`:
```css
:root {
    --primary-color: #D4502F;      /* Main brand color */
    --secondary-color: #2C3E50;    /* Dark text color */
    --accent-color: #F39C12;       /* Highlight color */
}
```

### Update Menu Items
Edit the menu section in `index.html` to add/remove items:
```html
<div class="menu-item starters">
    <div class="menu-item-content">
        <h3>Item Name</h3>
        <p>Item Description</p>
    </div>
    <span class="menu-price">₹Price</span>
</div>
```

## 💡 Features Breakdown

### 1. Navigation Bar
- Sticky header with logo
- Responsive hamburger menu
- Smooth scrolling to sections

### 2. Hero Section
- Large background image
- Compelling headline and subheading
- Two prominent call-to-action buttons

### 3. Menu Filtering
- Click tabs to filter by category
- All/Starters/Main Course/Beverages/Desserts
- Dynamic category filtering with smooth transitions

### 4. Reservation System
- Modal form for table bookings
- Form validation
- WhatsApp integration
- Multiple booking methods

### 5. Gallery
- Responsive grid layout
- Image hover effects
- Clickable images to view full size

### 6. Contact Section
- Multiple contact methods
- Embedded Google Maps
- Operating hours

### 7. Responsive Design
- Mobile-first approach
- Breakpoints for tablets and phones
- Touch-friendly buttons and menus

## 🔧 Technical Details

### HTML
- Semantic HTML5 structure
- Accessibility-friendly markup
- Open Graph meta tags ready

### CSS
- CSS Grid and Flexbox
- CSS Variables for easy customization
- Mobile-first responsive design
- Smooth animations and transitions
- No external dependencies

### JavaScript
- Vanilla JavaScript (no jQuery)
- Smooth scrolling
- Mobile menu toggle
- Form validation
- Event listeners
- LocalStorage for cart (optional enhancement)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🎯 Best Practices Implemented

✅ Performance optimized
✅ SEO-friendly structure
✅ Accessibility considerations
✅ Cross-browser compatible
✅ Mobile-first design
✅ Smooth animations
✅ User-friendly forms
✅ Social media ready

## 📝 Adding More Features

### To Add:
1. **Online Ordering System** - Connect to payment gateway
2. **Blog Section** - Food and restaurant tips
3. **Staff Directory** - Chef and staff profiles
4. **Event Calendar** - Upcoming events
5. **Instagram Feed** - Real-time social media integration
6. **Customer Testimonials Slider** - Auto-rotating reviews

## 🔐 Security Notes

- Forms are front-end validated
- For production, add server-side validation
- Protect WhatsApp and email info for production
- Consider HTTPS for live deployment

## 🌐 Deployment

### To Deploy Online:
1. **Free Options**:
   - Netlify (drag & drop)
   - Vercel
   - GitHub Pages
   - Firebase Hosting

2. **Paid Hosting**:
   - Bluehost
   - GoDaddy
   - AWS
   - DigitalOcean

## 📞 Support & Maintenance

- Update content regularly
- Keep images optimized and up-to-date
- Monitor form submissions
- Update prices and menu seasonally
- Test on various devices regularly

## 📄 License

Free to use and modify for your restaurant

## 🎉 You're All Set!

Your professional restaurant website is ready to use. Customize it with your restaurant's information, images, and colors. Start showcasing your delicious food to your customers!

Happy serving! 🍽️
