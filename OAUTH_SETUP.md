# 🔐 OAuth Setup Guide for TechVault

## 🎯 Quick Setup Instructions

Your TechVault store is ready for OAuth, but you need to set up real credentials. Here's how:

---

## 🔴 Google OAuth Setup

### Step 1: Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the **Google+ API** and **Google OAuth2 API**

### Step 2: Create OAuth Credentials
1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **OAuth 2.0 Client IDs**
3. Choose **Web application**
4. Set **Authorized redirect URIs**:
   ```
   http://localhost:5000/api/auth/google/callback
   ```
5. Copy your **Client ID** and **Client Secret**

### Step 3: Update Environment Variables
Replace in `docker-compose.yml`:
```yaml
GOOGLE_CLIENT_ID: "your-actual-google-client-id.googleusercontent.com"
GOOGLE_CLIENT_SECRET: "your-actual-google-client-secret"
```

---

## 🔵 Facebook OAuth Setup

### Step 1: Create Facebook App
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Click **Create App** → **Consumer**
3. Add **Facebook Login** product

### Step 2: Configure Facebook Login
1. Go to **Facebook Login** → **Settings**
2. Add **Valid OAuth Redirect URIs**:
   ```
   http://localhost:5000/api/auth/facebook/callback
   ```
3. Copy your **App ID** and **App Secret**

### Step 3: Update Environment Variables
Replace in `docker-compose.yml`:
```yaml
FACEBOOK_APP_ID: "your-actual-facebook-app-id"
FACEBOOK_APP_SECRET: "your-actual-facebook-app-secret"
```

---

## 💳 Razorpay Setup

### Step 1: Create Razorpay Account
1. Go to [Razorpay](https://razorpay.com/)
2. Sign up for account
3. Complete KYC verification

### Step 2: Get API Keys
1. Go to **Settings** → **API Keys**
2. Generate **Test Keys** for development
3. Copy **Key ID** and **Key Secret**

### Step 3: Update Environment Variables
Replace in `docker-compose.yml`:
```yaml
RAZORPAY_KEY_ID: "rzp_test_your_actual_key_id"
RAZORPAY_KEY_SECRET: "your_actual_razorpay_secret"
```

---

## 🚀 Apply Changes

After updating credentials:

```bash
# Restart services
cd /home/taran/.aws/amazonq/gaming-store
docker-compose down
docker-compose up -d

# Test OAuth
# Visit: http://localhost:8080/login
# Click Google/Facebook buttons
```

---

## 🎯 Current Status

**✅ Working Now:**
- Regular email/password login
- Razorpay payment (test mode)
- All other features

**⚠️ Needs Setup:**
- Google OAuth (needs real credentials)
- Facebook OAuth (needs real credentials)
- Production Razorpay (needs real keys)

---

## 🔧 Quick Test Without OAuth

You can test everything else right now:

1. **Login**: Use any email/password
2. **Shopping**: Add products to cart
3. **Payment**: Complete checkout with Razorpay test mode
4. **Orders**: View order history

**OAuth is optional - your store works perfectly without it!**

---

## 📞 Need Help?

If you need help setting up OAuth:
1. The regular login still works perfectly
2. All payment features work in test mode
3. OAuth is just an additional convenience feature

**Your TechVault store is fully functional right now!** 🎉
