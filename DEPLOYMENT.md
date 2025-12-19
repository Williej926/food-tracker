# Deployment Guide

## Prerequisites Checklist

Before deploying, make sure you have:

- [ ] Vercel account (sign up at https://vercel.com)
- [ ] Vercel Blob storage created
- [ ] App icons created (optional but recommended)

## Step 1: Create Vercel Blob Storage

1. Go to https://vercel.com/dashboard
2. Click "Storage" in the sidebar
3. Click "Create Database" → Choose "Blob"
4. Name it "food-app-storage" (or any name)
5. Click "Create"
6. Copy the **BLOB_READ_WRITE_TOKEN** (you'll need this!)

## Step 2: Deploy to Vercel

### Option A: Deploy with Vercel CLI (Quickest)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy!
vercel --prod
```

During deployment, you'll be asked:
- **Set up and deploy?** Yes
- **Which scope?** Your username
- **Link to existing project?** No
- **Project name?** food (or your choice)
- **Directory?** ./ (just press Enter)
- **Override settings?** No

After deployment:
1. Go to your Vercel dashboard
2. Click on your project
3. Go to Settings → Environment Variables
4. Add these variables:
   - `BLOB_READ_WRITE_TOKEN` → (paste your token)
   - `NEXT_PUBLIC_BASE_URL` → Your production URL (e.g., `https://food-abc123.vercel.app`)
5. Go to Deployments → Redeploy latest deployment

### Option B: Deploy via GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit"

# Create a new repo on GitHub, then:
git remote add origin https://github.com/yourusername/food.git
git branch -M main
git push -u origin main
```

Then:
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Configure environment variables:
   - `BLOB_READ_WRITE_TOKEN`
   - `NEXT_PUBLIC_BASE_URL`
4. Click Deploy

## Step 3: Get Your Production URL

After deployment, Vercel will give you a URL like:
```
https://food-abc123.vercel.app
```

or you can set up a custom domain in Vercel settings.

## Step 4: Update Environment Variables

1. In Vercel dashboard → Your project → Settings → Environment Variables
2. Update `NEXT_PUBLIC_BASE_URL` with your actual production URL
3. Redeploy (Deployments tab → Click "Redeploy")

## Step 5: Test on Mobile

### Test Upload:
1. Open your production URL in **Safari on iPhone**
2. Create a new room
3. Save the upload URL
4. Try uploading a photo via camera
5. Try uploading from gallery

### Test Viewing:
1. Share the view URL to another device or person
2. They should see the TikTok-style swipe interface
3. Test swipe up/down (navigation)
4. Test swipe left/right (reactions)
5. Verify reactions are saved

### Test PWA:
1. In Safari, tap Share → "Add to Home Screen"
2. Name it "Food Tracker" or whatever you like
3. Tap Add
4. Launch from home screen - should look like a native app!

## Step 6: (Optional) Set Up Custom Domain

1. Buy a domain (e.g., from Namecheap, Google Domains)
2. In Vercel → Settings → Domains
3. Add your domain
4. Follow Vercel's DNS instructions
5. Update `NEXT_PUBLIC_BASE_URL` environment variable with new domain
6. Redeploy

## Troubleshooting

### Camera not working
- Make sure you're using HTTPS (Vercel provides this automatically)
- Check Safari → Settings → Camera permissions
- Try clearing cache and reloading

### Images not uploading
- Verify `BLOB_READ_WRITE_TOKEN` is correct in Vercel env variables
- Check Vercel deployment logs for errors
- Make sure Blob storage is created and active

### App not loading
- Check Vercel deployment logs
- Verify all environment variables are set
- Try redeploying

### Reactions not saving
- Check browser console for errors
- Verify API routes are working (check Network tab)
- Ensure reactions.json blob is being created

## Monitoring & Logs

View logs in Vercel:
1. Go to your project
2. Click "Deployments"
3. Click on latest deployment
4. View "Functions" logs to see API errors

## Cost Monitoring

Keep an eye on usage:
1. Vercel dashboard → Storage → Your Blob storage
2. Check storage size and bandwidth
3. Monitor costs in Billing section

For ~100 images/month, expect ~$1-3/month on Vercel Blob.

## Next Steps

After deployment:

1. ✅ Share upload URL with yourself (save it!)
2. ✅ Share view URL with your partner
3. ✅ Add app to both your home screens
4. ✅ Start tracking your meals!
5. ✅ Get accountability feedback through swipes

## Quick Deploy Commands

```bash
# Deploy to production
vercel --prod

# Deploy to preview (testing)
vercel

# View logs
vercel logs

# Pull environment variables locally
vercel env pull .env.local

# Link local project to Vercel project
vercel link
```

## Security Notes

- Room URLs are randomly generated (11 characters = millions of combinations)
- Anyone with a URL can access that room's content
- Don't share room URLs publicly
- Consider this when uploading sensitive content

## Backup Strategy

Images are stored in Vercel Blob. To backup:

1. Use Vercel Blob API to list and download all images
2. Or use the Vercel CLI to export data
3. Or manually download images from the upload page grid

There's no built-in backup feature yet.

## Support

If you run into issues:

1. Check Vercel deployment logs
2. Check browser console (F12)
3. Review this guide
4. Check `README.md` for troubleshooting
5. Check Vercel documentation: https://vercel.com/docs

---

You're all set! Deploy and start your diet accountability journey! 🚀
