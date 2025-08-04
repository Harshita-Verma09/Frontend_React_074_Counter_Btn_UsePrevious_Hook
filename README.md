# Counter Button with usePrevious Hook

This project is a simple React + TypeScript app built with Vite. It demonstrates a counter component that displays the current and previous count using a custom `usePrevious` hook.

## Features

- Increment, decrement, and reset counter buttons
- Shows previous counter value using a custom React hook
- Responsive and modern UI

## Getting Started

### Install dependencies

```sh
npm install
```

### Run the development server

```sh
npm run dev
```

### Build for production

```sh
npm run build
```

### Preview production build

```sh
npm run preview
```

## Project Structure

- `src/component/Counter.tsx`: Main counter component with the `usePrevious` hook
- `src/App.tsx`: App entry point
- `src/main.tsx`: React DOM rendering
- `public/`: Static assets

## Custom Hook: usePrevious

The [`usePrevious`](src/component/Counter.tsx) hook stores the previous value of a state variable across renders.
