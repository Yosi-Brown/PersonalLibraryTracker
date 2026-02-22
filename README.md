# 📚 Personal Library Tracker

A modern web application for searching books using the Google Books API and managing your personal wishlist. Built with React, TypeScript, and Tailwind CSS.

## ✨ Features

- 🔍 **Book Search** - Search millions of books using the Google Books API
- 💾 **Persistent Wishlist** - Save your favorite books to a wishlist (stored in localStorage)
- 📚 **Book Details** - View book descriptions in an interactive modal
- 🎨 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- ⚡ **Performance Optimized** - Debounced searches and memoized components
- 🛡️ **Type Safe** - Full TypeScript strict mode compliance
- 🎯 **Error Handling** - Comprehensive error states and user feedback

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **pnpm** (v8 or higher) - [Install pnpm](https://pnpm.io/installation)

### Installation

1. **Clone the repository** (if applicable):

   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Set up environment variables**:

   Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

   Then edit `.env.local` and add your Google Books API key:

   ```env
   VITE_GOOGLE_API_KEY=your_google_books_api_key_here
   ```

   To get your Google Books API key:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project
   - Enable the Google Books API
   - Create an API key (no authentication required)
   - Copy the key to `.env.local`

### Development

Start the development server:

```bash
pnpm dev
```

The app will be available at `http://localhost:5173`

### Building for Production

Build the project:

```bash
pnpm build
```

This generates optimized files in the `dist/` folder.

Preview the production build:

```bash
pnpm preview
```

### Available Scripts

| Command        | Purpose                          |
| -------------- | -------------------------------- |
| `pnpm dev`     | Start development server         |
| `pnpm build`   | Build for production             |
| `pnpm preview` | Preview production build locally |

## 📁 Project Structure

```
src/
├── components/
│   ├── BookCard.tsx          # Individual book card component
│   ├── BookList.tsx          # Search results display
│   ├── WishList.tsx          # Wishlist page
│   ├── Navbar.tsx            # Navigation bar
│   ├── Search.tsx            # Search input form
│   ├── ErrorAlert.tsx        # Error notification
│   ├── LoadingSpinner.tsx    # Loading animation
│   └── ui/                   # shadcn/ui components
├── context/
│   └── BooksContext.tsx      # Global state management
├── hooks/
│   ├── useDebounce.ts        # Debounce hook
│   └── index.ts
├── types/
│   └── index.ts              # TypeScript interfaces
├── constants.ts              # Configuration constants
├── App.tsx                   # Main app component
├── main.tsx                  # Entry point
└── index.css                 # Global styles
```

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **lucide-react** - Icons
- **Google Books API** - Book data source

## 🎯 How to Use

1. **Search for Books**:
   - Enter a book title or author name in the search box
   - Click "Search Book" or press Enter
   - Browse the search results

2. **Add to Wishlist**:
   - Click the "Add to Wish List" button on any book card
   - The button will show "✓ Saved" when added

3. **View Wishlist**:
   - Click the "Wish List" tab in the navigation bar
   - Your saved books will appear here

4. **Remove from Wishlist**:
   - Go to the Wish List tab
   - Click the "Remove from Wish List" button on any book

5. **View Book Details**:
   - Click the "Book Detail" button to see the book description
   - Click "Go Back" to close the modal

## 💾 Data Persistence

Your wishlist is automatically saved to your browser's localStorage. It will persist even after closing and reopening the app, as long as you don't clear your browser's local storage.

## ⚙️ Configuration

All configuration constants are in `src/constants.ts`:

```typescript
export const API_CONFIG = {
  GOOGLE_BOOKS_API_BASE: 'https://www.googleapis.com/books/v1/volumes',
  STORAGE_KEY: 'WishList',
  DEBOUNCE_DELAY_MS: 300,
};
```

## 🔍 Troubleshooting

### "API key not found" error

- Make sure you created a `.env.local` file
- Verify the `VITE_GOOGLE_API_KEY` environment variable is set correctly
- Restart the dev server after adding the `.env.local` file

### Wishlist not persisting

- Check that localStorage is enabled in your browser
- Clear browser cache and try again
- Check the browser's DevTools Console for errors

### Build fails with TypeScript errors

- Run `pnpm build` to see detailed errors
- Ensure all TypeScript types are correct
- Check that all imports are valid

## 📱 Responsive Design

The app is fully responsive:

- **Mobile** (< 768px): Single column layout, optimized touch targets
- **Tablet** (768px - 1024px): Two-column grid
- **Desktop** (> 1024px): Multi-column grid with wider padding

## 🚀 Deployment

The app can be deployed to any static hosting service:

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm run build
# Deploy the 'dist' folder to Netlify
```

### GitHub Pages

1. Add to `vite.config.ts`: `base: '/repository-name/'`
2. Run `pnpm build`
3. Deploy the `dist` folder

## 📝 Notes

- The app uses the free Google Books API (no authentication required)
- API has rate limiting - avoid excessive rapid searches
- All book data is fetched from Google Books API
- Wishlist is stored locally in the browser

## 🐛 Reporting Issues

If you find any bugs or issues:

1. Check the browser console for error messages
2. Clear cache and try again
3. Verify your API key is correct
4. Check network connectivity

## 📄 License

This project is open source and available under the MIT License.

---

**Happy reading! 📚**
