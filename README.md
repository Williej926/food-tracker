# Food Tracker - Diet Accountability App

A mobile-first web app for diet accountability. Upload food photos and get feedback from your partner through intuitive swipe gestures.

## Features

- **Mobile-optimized** TikTok-style swipe interface
- **Upload photos** via camera or gallery
- **Like/Dislike feedback** - swipe left/right to rate
- **Real-time updates** - photos appear instantly
- **No authentication** - simple obscure URL access
- **Vercel Blob storage** - permanent image hosting

## How It Works

### For the Uploader (You)
1. Create a new room
2. Get your unique upload URL
3. Take photos of your meals with your phone camera
4. Photos are instantly saved to Vercel Blob

### For the Viewer (Partner)
1. Access the viewing URL
2. Swipe **up/down** to navigate between photos
3. Swipe **left** to dislike (❌) - poor food choice
4. Swipe **right** to like (❤️) - good food choice
5. Feedback is saved and visible to both

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for swipe animations
- **Vercel Blob** for image storage
- **React Hot Toast** for notifications

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Vercel account

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up Vercel Blob Storage:
   - Go to https://vercel.com/dashboard/stores
   - Create a new Blob store
   - Copy the `BLOB_READ_WRITE_TOKEN`

3. Configure environment variables:
   - Edit `.env.local` and add your token:
```
BLOB_READ_WRITE_TOKEN=your_actual_token_here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

4. Run the development server:
```bash
npm run dev
```

5. Open http://localhost:3000 in your browser

## Local Testing

1. **Create a room:**
   - Visit http://localhost:3000
   - Click "Create New Room"
   - Save both URLs

2. **Test upload:**
   - Open the upload URL
   - Click "Open Camera" or "Choose from Gallery"
   - Upload a test image

3. **Test viewing:**
   - Open the view URL (on same device or another)
   - Swipe up/down to navigate
   - Swipe left/right to like/dislike

## Deployment to Vercel

### Option 1: Vercel CLI (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel --prod
```

4. Set environment variables in Vercel dashboard:
   - Go to your project settings
   - Add `BLOB_READ_WRITE_TOKEN` with your Vercel Blob token
   - Add `NEXT_PUBLIC_BASE_URL` with your production URL (e.g., `https://food.vercel.app`)

### Option 2: GitHub + Vercel Dashboard

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. Go to https://vercel.com/new
3. Import your GitHub repository
4. Configure environment variables:
   - `BLOB_READ_WRITE_TOKEN`
   - `NEXT_PUBLIC_BASE_URL`
5. Deploy

## Mobile Testing

### Important: Test on actual mobile devices

1. **iOS (Safari):**
   - Camera access requires HTTPS (use Vercel deployment)
   - Full-screen works best in Safari
   - Test "Add to Home Screen" for app-like experience

2. **Android (Chrome):**
   - Camera works in HTTP on localhost
   - Test swipe gestures with touch
   - Verify haptic feedback

### Testing Checklist

- [ ] Create room on mobile
- [ ] Upload via camera
- [ ] Upload via gallery
- [ ] Share view URL to partner
- [ ] Test vertical swipe (navigation)
- [ ] Test horizontal swipe (reactions)
- [ ] Verify reactions persist after refresh
- [ ] Test with 10+ images

## File Structure

```
food/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Global styles
│   ├── [roomId]/
│   │   ├── page.tsx               # Viewer (TikTok swipe)
│   │   └── upload/
│   │       └── page.tsx           # Uploader
│   └── api/
│       ├── rooms/route.ts         # Create room
│       └── [roomId]/
│           ├── upload/route.ts    # Upload image
│           ├── images/route.ts    # Get images
│           └── react/route.ts     # Save reactions
├── components/
│   ├── TikTokSwiper.tsx           # Swipe interface
│   └── ImageUploader.tsx          # Upload component
└── .env.local                      # Environment variables
```

## API Routes

### POST /api/rooms
Create a new room with obscure ID.

**Response:**
```json
{
  "roomId": "x7k9mP2qL3n",
  "uploadUrl": "https://app.vercel.app/x7k9mP2qL3n/upload",
  "viewUrl": "https://app.vercel.app/x7k9mP2qL3n"
}
```

### POST /api/[roomId]/upload
Upload image to Vercel Blob.

**Body:** `multipart/form-data` with `file` field

### GET /api/[roomId]/images
Get all images with reactions.

**Response:**
```json
{
  "images": [
    {
      "id": "rooms/x7k9/...",
      "url": "https://blob.vercel-storage.com/...",
      "uploadedAt": "2025-12-19T00:00:00Z",
      "reaction": "like" | "dislike" | null
    }
  ]
}
```

### POST /api/[roomId]/react
Save like/dislike reaction.

**Body:**
```json
{
  "imageId": "rooms/x7k9/...",
  "reaction": "like" | "dislike"
}
```

## Swipe Gestures

### Viewer (TikTok Swipe Interface)

- **Swipe UP** ↑ - Next photo
- **Swipe DOWN** ↓ - Previous photo
- **Swipe RIGHT** → - Like (❤️)
- **Swipe LEFT** ← - Dislike (❌)

### Visual Feedback

- Heart (❤️) appears when swiping right
- X (❌) appears when swiping left
- Opacity increases as you swipe further
- Haptic feedback on mobile

## Troubleshooting

### Camera not working
- Ensure you're using HTTPS (required for camera access)
- Check browser permissions
- Try using "Choose from Gallery" instead

### Images not uploading
- Check `.env.local` has correct `BLOB_READ_WRITE_TOKEN`
- Verify token has write permissions
- Check file size (max 10MB)

### Swipes not detected
- Ensure you're swiping a sufficient distance
- Check that drag isn't conflicting with browser gestures
- Try in fullscreen mode

### Images not appearing in viewer
- Wait 5 seconds (polling interval)
- Refresh the page
- Check browser console for errors

## Cost Estimates

### Vercel Blob Storage

- **Free tier:** 500MB storage, 1GB bandwidth/month
- **Pro tier:** $0.15/GB storage, $0.30/GB bandwidth
- **Estimated:** For personal use with ~100 images/month: ~$1-3/month

### Vercel Hosting

- **Hobby tier:** Free for personal projects
- **Pro tier:** $20/month (if needed for more resources)

## iOS "Add to Home Screen" Support

✅ **PWA features are already configured!**

The app is set up to work like a native iOS app when added to the home screen. See `PWA-SETUP.md` for detailed instructions.

### Quick Setup:

1. **Create app icons** (192x192 and 512x512 PNG files)
   - Use https://realfavicongenerator.net/ or create manually
   - Save as `public/icon-192.png` and `public/icon-512.png`

2. **Deploy to Vercel** (required for HTTPS and camera access)

3. **On iPhone:**
   - Open app in Safari
   - Tap Share → "Add to Home Screen"
   - Launch from home screen → **looks like a native app!**

When launched from home screen:
- ✅ No Safari UI (fullscreen)
- ✅ Looks like a native app
- ✅ Camera works seamlessly
- ✅ Smooth swipe gestures

## Future Enhancements

- [x] PWA support (basic standalone mode)
- [ ] Service worker (offline mode)
- [ ] Image deletion
- [ ] Bulk download as ZIP
- [ ] Custom room names
- [ ] Upload limits per room
- [ ] Room expiration (auto-delete after 30 days)
- [ ] Image compression before upload
- [ ] Stats dashboard (like/dislike ratios)

## Security Note

This app uses "security through obscurity" - room URLs are random 11-character IDs. Anyone with the URL can access the content. Do not share URLs publicly or use for sensitive content.

## License

MIT

## Support

For issues or questions, please check:
1. This README
2. The plan file at `.claude/plans/ancient-wibbling-fountain.md`
3. Vercel documentation at https://vercel.com/docs

---

Built with ❤️ for diet accountability
