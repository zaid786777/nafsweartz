# Nafs Luxury Storefront

Build a premium, high-end minimalist e-commerce storefront for a clothing brand called "nafs". 

Design Rules:

- The theme must be deep black and luxury gold with plenty of clean white/negative space.

- The typography should look high-end, clean, and modern.

- Create a grid layout to display product images. (Leave placeholder image components where I can upload my shirt pictures later).

E-commerce & Cart Functionality:

- Create a fully functional "Add to Cart" system. 

- Customers should be able to select a shirt size (S, M, L, XL) and click "Add to Cart".

- Add a visible floating Cart Icon in the top right corner that shows a badge with the number of items currently in the cart.

- Clicking the cart icon should open a clean sliding sidebar or modal showing the items they added, their selected sizes, and a "Total" calculated price.

The Checkout System (No Credit Cards):

- In the Cart view, replace the standard credit card checkout with a prominent gold button that says "Proceed to Checkout via WhatsApp" or "Order via Instagram DM".

- When the customer clicks this checkout button, it should NOT ask for a card. Instead, have it automatically generate a text message summary of their cart (e.g., "Hi nafs team, I want to pre-order: 1x Classic Shirt (Size M), 1x Spine Design Shirt (Size L). Total: $XX").

- Make this button open a direct chat link to my contact info: [INSERT YOUR WHATSAPP LINK LIKE https://wa.me/255XXXXXXXXX OR YOUR INSTAGRAM LINK].

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://nafsweartz.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/077aeb58-f514-453b-8f06-27b4db5d6dd8).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
