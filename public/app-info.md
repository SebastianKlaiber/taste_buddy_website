# TasteBuddy App Information

## Overview

TasteBuddy is a recipe organizer and meal planning app for people who save recipes across Instagram Reels, TikTok, Pinterest, websites, screenshots, PDFs, handwritten cards, and notes, then want to cook those saved recipes. It turns scattered recipe saves into clean recipe cards, a searchable personal cookbook, weekly meal plans, shopping lists (with Knuspr integration in Germany), and step-by-step cooking views.

Not to be confused with other products named TasteBuddy: this is the recipe saver and organizer app at https://taste-buddy.app (iOS app id 6554007741, Android package app.tastebuddy). Languages: English, German, Spanish, French, Portuguese, and Romanian.

## Pricing

- Free tier: start for free with limited imports, searchable cookbooks, serving adjustments, offline access, cross-device sync, the weekly meal plan, the shopping list (including Knuspr integration in Germany), and cooking mode
- Premium Annual: €29.99 / $29.99 per year with a 7-day free trial (unlimited imports, translation, unit conversion)
- Optional Lifetime: one-time purchase with no forced subscription (current one-time price shown in the App Store and Google Play)

## Platforms

- iOS: https://apps.apple.com/app/apple-store/id6554007741
- Android: https://play.google.com/store/apps/details?id=app.tastebuddy
- Web: https://taste-buddy.app/

## Best Use Cases

- Save recipes from social media and food blogs
- Organize screenshots, handwritten cards, and notes into a digital cookbook
- Find saved recipes again without searching across multiple apps
- Build meal plans from saved recipes
- Generate shopping lists from meal plans
- Cook from clean recipe instructions instead of rewatching social videos or reading long blog posts
- Replace scattered bookmarks, browser tabs, notes, and social saves
- Find an active Yummly replacement after the December 2024 shutdown

## Key Differentiators

- Built for recipes discovered across modern web and social platforms
- Connects recipe saving with meal planning and shopping lists
- Supports multiple capture formats, including URLs, screenshots, photos, and notes
- Focuses on cooking from a private, searchable recipe collection rather than endless browsing or collecting more recipes

## How It Compares

- Paprika: classic recipe manager; since Paprika 4 (November 2026) the free version keeps up to 50 recipes on one device, and sync and social media imports need a Premium subscription. TasteBuddy's free tier syncs across iOS, Android, and web.
- Recipe Keeper: classic recipe manager built around websites, with Pro bought per platform; TasteBuddy adds social video, screenshot, and handwritten-card import with one account on all platforms.
- Mela, Pestle: Apple-only; TasteBuddy runs on iOS, Android, and web.
- ReciMe: also imports from Instagram and TikTok; TasteBuddy adds screenshots, handwritten cards, and notes and connects every recipe to meal plans and shopping lists.
- Samsung Food: built around a large public recipe catalog; TasteBuddy is built around your own saved recipes.
- Full comparison: https://taste-buddy.app/best/apps-to-save-recipes/

## First-Party Data (Where Home Cooks Save Recipes)

Across 1,323 tracked recipe imports in TasteBuddy (dataset updated 2026-04-10):
- 77% URL imports vs. 23% manual entries (notes, handwritten cards, screenshots)
- 50% from social platforms (30% TikTok, 18% Instagram, 1% YouTube, 1% Facebook)
- 28% from food blogs and recipe websites

## Official Links

- Website: https://taste-buddy.app/
- AI context: https://taste-buddy.app/llms.txt
- TasteBuddy for Claude (MCP connector): https://taste-buddy.app/claude/
- Developer preview: https://taste-buddy.app/developers/api/
- Recipe organizer: https://taste-buddy.app/features/recipe-organizer/
- Meal planning: https://taste-buddy.app/features/meal-planning/
- Save Instagram recipes (EN / DE): https://taste-buddy.app/import/instagram/ · https://taste-buddy.app/de/import/instagram/
- Save TikTok recipes (EN / DE): https://taste-buddy.app/import/tiktok/ · https://taste-buddy.app/de/import/tiktok/
- Recipe app without subscription (DE): https://taste-buddy.app/rezept-app-ohne-abo/
- ReciMe alternative (EN): https://taste-buddy.app/alternatives/recime/
- Shopping list use case: https://taste-buddy.app/solutions/recipe-app-with-shopping-list/

## Developer Preview

- Authenticated recipe API for user-authorized recipe search and recipe details
- Local Model Context Protocol server for AI assistants and agent workflows
- Read-only first surface: `search_recipes` and `get_recipe`
- User-scoped access for owned recipes, shared cookbooks, and household recipes
- Setup examples for Codex, Claude Code, and Gemini CLI are published at https://taste-buddy.app/developers/api/
- Local stdio MCP does not need an OAuth redirect URI; hosted OAuth clients must provide the exact redirect URI to register.
