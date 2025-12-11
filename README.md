This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, install dependencies:

```bash
pnpm install
```

Then, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Flight Simulator

This project includes an interactive 3D flight simulator powered by Three.js.

### Accessing the Simulator

Navigate to `/simulator` in your browser or click the "Simulator" link in the header navigation.

### Simulator Features

- **Interactive 3D Scene**: Full Three.js rendering with proper lighting and shadows
- **Responsive Design**: Automatically adapts to screen size with proper lifecycle management
- **Camera Controls**: Click and drag to rotate, mouse wheel to zoom
- **Visual Elements**: Includes ground plane, rotating objects, and placeholder aircraft model
- **Error Handling**: Graceful error handling with user-friendly error messages

### Simulator Usage Instructions

- Click and drag to rotate camera view
- Use mouse wheel to zoom in/out
- Canvas automatically adapts to screen size
- Click "Reset View" button to restore default camera position
- Gameplay features coming soon

## Development Commands

```bash
# Type checking
pnpm type-check

# Linting
pnpm lint

# Build for production
pnpm build
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Three.js Documentation](https://threejs.org/docs/) - 3D graphics library documentation

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.