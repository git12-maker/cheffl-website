# Cheffl Design Tokens

This document contains the design tokens used in both the Cheffl Flutter app and the Cheffl website. **Keep these in sync** when making design changes.

## Colors

### Primary Colors (Forest Green)
- **Primary:** `#1B4D3E`
- **Primary Dark:** `#153A2E`
- **Primary Light:** `#2A6B5A`

### Accent Colors (Warm Gold)
- **Accent:** `#D4A574`
- **Accent Dark:** `#B8905F`
- **Accent Light:** `#E8C19A`

### Neutral Colors
- **White:** `#FFFFFF`
- **Black:** `#000000`
- **Grey 50:** `#FAFAFA`
- **Grey 100:** `#F5F5F5`
- **Grey 200:** `#EEEEEE`
- **Grey 300:** `#E0E0E0`
- **Grey 400:** `#BDBDBD`
- **Grey 500:** `#9E9E9E`
- **Grey 600:** `#757575`
- **Grey 700:** `#616161`
- **Grey 800:** `#424242`
- **Grey 900:** `#212121`

### Light Theme
- **Background:** `#FFFFFF`
- **Foreground:** `#212121`
- **Surface:** `#FAFAFA`
- **On Surface:** `#424242`
- **Divider:** `#E0E0E0`

### Dark Theme
- **Background:** `#121212`
- **Foreground:** `#FFFFFF`
- **Surface:** `#1E1E1E`
- **On Surface:** `#E0E0E0`
- **Divider:** `#424242`

## Typography

- **Font Family:** Inter (Google Fonts)
- **Font Weights:** 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

## Border Radius

- **Small:** `8px`
- **Medium:** `12px`
- **Large:** `16px`
- **XLarge:** `20px`

## Design Style

- **Style:** Minimalist, premium, Spotify/Apple inspired
- **Approach:** Clean, hierarchical typography
- **Modes:** Dark + Light mode support

## Sync Instructions

When updating design tokens:

1. **Flutter App** (`ChefflApp/lib/core/constants/colors.dart`):
   - Update `AppColors` class with new color values
   - Update `AppBorderRadius` class with new radius values

2. **Website** (`cheffl-website/app/globals.css`):
   - Update CSS variables in `:root` selector
   - Update `@theme inline` block if needed

3. **Documentation** (this file):
   - Update this document with new values

## Last Updated

Initial sync: January 2025
