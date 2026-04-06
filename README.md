# Anna's Café - Website

Welcome to Anna's Café official website! This is a modern, interactive, and fully responsive website for a cozy café business.

## 📁 File Structure

```
annas-cafe/
├── index.html          # Main HTML file
├── styles.css          # All CSS styling
├── script.js           # JavaScript for interactivity
└── README.md           # This file
```

## 🚀 Getting Started

### Option 1: Direct File Opening (Simplest)
1. Extract the website folder to your desired location
2. Double-click on `index.html` in your file explorer
3. The website will open in your default web browser

### Option 2: Using a Local Server (Recommended for Development)

#### Using Python 3:
```bash
cd annas-cafe
python -m http.server 8000
```
Then open your browser and visit: `http://localhost:8000`

#### Using Python 2:
```bash
cd annas-cafe
python -m SimpleHTTPServer 8000
```
Then open your browser and visit: `http://localhost:8000`

#### Using Node.js (if installed):
```bash
cd annas-cafe
npx http-server
```

#### Using PHP (if installed):
```bash
cd annas-cafe
php -S localhost:8000
```

## 📱 Features

### Navigation
- **Sticky Header** - Navigation bar stays at the top while scrolling
- **Smooth Transitions** - Elegant fade-in animations between sections
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices

### Sections

1. **Home** - Overview of why customers should choose Anna's Café
   - Key selling points with icons
   - Customer insights and statistics
   - Call-to-action buttons

2. **About** - Customer persona information
   - Coffee Lovers
   - Dessert Enthusiasts
   - Healthy Eaters
   - Quick Snack Seekers

3. **Menu** - Complete menu with prices in Indian Rupees (₹)
   - Coffee selections (6 items)
   - Food options (6 items)
   - Desserts (6 items)
   - Special Combos (4 items)

4. **Innovation** - Modern features and social media strategy
   - Digital Menu & QR Ordering
   - AI-Based Recommendations
   - Loyalty Programme
   - Online Booking & Delivery
   - Social media engagement strategies

5. **Contact** - Location, hours, and social media links
   - Address and phone number
   - Operating hours
   - Social media links

## 🎨 Design Features

- **Color Scheme**: Warm, inviting coffee-inspired colors
  - Primary: #8b6f47 (Coffee Brown)
  - Accent: #d4a574 (Gold)
  - Background: Cream gradient (#faf6f1)

- **Typography**: Clear, modern fonts for excellent readability
- **Animations**: Smooth hover effects and page transitions
- **Icons**: Emoji for visual appeal and clarity

## ⌨️ Keyboard Shortcuts

Quick navigation using keyboard:
- Press **M** → Menu
- Press **H** → Home
- Press **C** → Contact
- Press **A** → About
- Press **I** → Innovation

## 📊 Customization Guide

### Change Colors
Open `styles.css` and modify these variables:
```css
/* Header Background */
background: linear-gradient(135deg, #8b6f47 0%, #a0876b 100%);

/* Accent Color */
color: #d4a574;

/* Text Colors */
color: #5c3d2e;
```

### Update Menu Items
Open `index.html` and modify the menu items within the menu-category sections:
```html
<div class="menu-item">
    <span class="menu-item-name">Item Name</span>
    <span class="menu-item-price">₹Price</span>
</div>
```

### Change Contact Information
Update these fields in the Contact section:
```html
📍 Your Address
📞 Your Phone Number
✉️ Your Email
```

### Update Social Media Links
Modify the social links in the Contact section:
```html
<a href="your-instagram-url" target="_blank">📸 Instagram</a>
<a href="your-facebook-url" target="_blank">👍 Facebook</a>
<a href="your-twitter-url" target="_blank">🐦 Twitter</a>
```

## 🌐 Deploying Your Website

### Free Hosting Options

#### 1. **Netlify** (Recommended)
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub, GitLab, or Email
3. Drag and drop the `annas-cafe` folder
4. Your site will be live instantly!

#### 2. **GitHub Pages**
1. Create a GitHub account
2. Create a new repository named `annas-cafe`
3. Upload your files
4. Enable GitHub Pages in repository settings
5. Your site will be available at `yourusername.github.io/annas-cafe`

#### 3. **Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Sign up and connect GitHub
3. Import your repository
4. Deploy with one click

#### 4. **Firebase Hosting**
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run: `firebase init`
3. Run: `firebase deploy`

### Paid Hosting with Domain

1. **Bluehost** - Affordable and easy
2. **SiteGround** - Great for small businesses
3. **GoDaddy** - Domain + Hosting bundles

## 🔧 Browser Compatibility

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📈 SEO Optimization Tips

To improve your website's search engine ranking:

1. **Update Meta Tags** in `index.html`:
   ```html
   <meta name="description" content="Your café description">
   <meta name="keywords" content="café, coffee, food, delivery">
   ```

2. **Add Schema Markup** for local business (optional)

3. **Optimize Images** if you add them

4. **Create a Sitemap** for search engines

## 📧 Support & Contact

For issues or improvements:
- Check the code comments in each file
- Review the inline documentation
- Test in different browsers

## 📝 License

This website template is free to use and modify for your business purposes.

## 🎯 Next Steps

1. ✅ Customize the café name and information
2. ✅ Update the menu with your actual items and prices
3. ✅ Add high-quality photos of your café
4. ✅ Update social media links
5. ✅ Deploy to a hosting platform
6. ✅ Share your website!

## 🌟 Tips for Success

- Keep content updated regularly
- Add photo gallery for your food items
- Include customer testimonials
- Add online ordering integration
- Maintain mobile responsiveness
- Use good quality images
- Keep loading times fast

---

**Made with ❤️ for Anna's Café**

Enjoy your beautiful new website! 🎉
