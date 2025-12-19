# PWA Setup for iOS "Add to Home Screen"

Your app is now configured to work like a native app when added to the iOS home screen!

## What's Been Configured

I've added the following PWA features:

1. **Web App Manifest** (`public/manifest.json`)
   - Defines app name, colors, and display mode
   - Sets `display: "standalone"` - removes Safari UI when launched

2. **iOS Meta Tags** (in `app/layout.tsx`)
   - `apple-mobile-web-app-capable` - enables standalone mode
   - `apple-mobile-web-app-status-bar-style` - styles the status bar
   - `apple-mobile-web-app-title` - app name on home screen

3. **Viewport Settings**
   - `viewport-fit=cover` - uses full screen including notch area
   - Prevents user scaling for app-like experience

## How to Add to Home Screen (iOS)

### On iPhone/iPad:

1. Open your deployed app in **Safari** (must be Safari, not Chrome)
2. Tap the **Share** button (square with arrow pointing up)
3. Scroll down and tap **"Add to Home Screen"**
4. Edit the name if you want (defaults to "Food Tracker")
5. Tap **"Add"**

The app icon will appear on your home screen like a native app!

### When You Launch It:

- No Safari UI (no address bar, no toolbars)
- Looks and feels like a native app
- Full-screen experience
- Stays in standalone mode (doesn't open Safari)

## Icon Setup (To-Do)

You need to create app icons for the home screen:

### Option 1: Use an Online Generator (Easiest)

1. Go to https://realfavicongenerator.net/
2. Upload a 512x512 image with your app logo/emoji
3. Download the generated icons
4. Copy these files to `public/`:
   - `icon-192.png`
   - `icon-512.png`
   - `apple-touch-icon.png` (optional, 180x180)

### Option 2: Create Manually

Create two PNG files:

1. **icon-192.png** - 192x192 pixels
2. **icon-512.png** - 512x512 pixels

Design tips:
- Use a simple, recognizable icon
- Food emoji (🍔 🍕 🥗) works great
- Purple background (#8b5cf6) matches your app theme
- High contrast for visibility

Save them in the `public/` folder.

### Option 3: Use Figma/Canva

1. Create a 512x512 design in Figma or Canva
2. Add food emoji or simple icon
3. Export as PNG
4. Resize to create 192x192 version
5. Save both in `public/` folder

## Temporary Solution

For now, the app will work with default icons. The PWA functionality is active, but iOS will use a screenshot or generic icon until you add proper icon files.

## Testing PWA Features

After adding to home screen:

✅ **Should work:**
- Launches in fullscreen (no Safari UI)
- Looks like a native app
- Camera access works
- Swipe gestures work smoothly
- Stays in the app (doesn't open Safari)

❌ **Limitations (vs native app):**
- Can't send push notifications
- Can't access contacts or calendar
- Limited offline support (without service worker)
- Must be online to load

## Advanced: Service Worker (Optional)

For offline support and better performance, you can add a service worker. This is optional but recommended for production.

Next.js makes this easy with the `next-pwa` package:

```bash
npm install next-pwa
```

Then configure in `next.config.ts`. Let me know if you want help setting this up!

## Status Bar Styling

The status bar (time, battery, signal) is set to `black-translucent`. This means:
- Status bar text is white (good for dark backgrounds)
- It overlays your app content
- Works great with your black viewer interface

If you want to change it:
- `default` - Black text on white background
- `black` - Black text on white background
- `black-translucent` - White text, overlays content (current)

Edit in `app/layout.tsx`:
```tsx
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
```

## Key PWA Meta Tags Explained

### `apple-mobile-web-app-capable="yes"`
Makes the app launch in standalone mode (no Safari UI).

### `viewport-fit=cover`
Extends the app to full screen, including notch/safe areas on newer iPhones.

### `display: "standalone"` (in manifest.json)
Tells iOS to hide Safari UI when launched from home screen.

## Deployment Notes

After deploying to Vercel:

1. Visit your production URL in Safari on iPhone
2. Add to home screen
3. Test camera access (requires HTTPS)
4. Test full-screen experience
5. Share viewing URL with partner to test on their device

## Troubleshooting

### "Add to Home Screen" option missing
- Must use Safari (not Chrome/Firefox)
- Try refreshing the page
- Check that manifest.json is accessible at `/manifest.json`

### Opens in Safari instead of standalone
- Delete the app from home screen
- Clear Safari cache
- Add to home screen again

### Icons not showing
- Make sure icon files exist in `public/` folder
- Clear Safari cache
- Re-add to home screen

### Camera not working in PWA
- Must be deployed with HTTPS (Vercel does this automatically)
- Check Safari settings → Privacy → Camera
- Try removing and re-adding to home screen

## Result

When everything is set up, your app will:

✨ Launch instantly from home screen
✨ Feel like a native app
✨ Have no browser UI
✨ Work in fullscreen
✨ Use smooth swipe gestures
✨ Access camera seamlessly

Perfect for daily diet tracking!
