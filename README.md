This is a [Next.js](https://nextjs.org) full-stack music app. The frontend and backend now run from a single repository.

## Getting Started

1. Configure environment variables in `.env`:

```bash
PORT=3000
BACKEND_API_BASE_PATH=/api/v1
NEXT_PUBLIC_BACKEND_API_URL=http://localhost:3000/api/v1
MONGO_URI=mongodb://localhost:27017/MusicPlayer
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
JWT_SECRET=your_jwt_secret
```

2. Install dependencies:

```bash
npm install
```

3. Run the full-stack server:

```bash
npm run dev
```

This starts:
- Next.js frontend
- Express backend API mounted at `/api/v1`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build and Start

```bash
npm run build
npm run start
```

## Notes

- Backend source is in `backend/`.
- Single entrypoint is `server.ts`.
- API routes remain compatible with existing frontend calls:
  - `/api/v1/user/*`
  - `/api/v1/singer/*`
  - `/api/v1/country/*`
  - `/api/v1/song/*`
  - `/api/v1/song-like/*`

If you are still keeping the old backend folder outside this app, it can now be removed.
