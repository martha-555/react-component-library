# React Components

Custom UI components with React 19, TypeScript, Tailwind CSS, and Storybook.

## Getting Started

```bash
npm install
npm run dev          # app on :5173
npm run storybook    # storybook on :6006
```

## Components

### Input

Text field with label, error state, password toggle, and clear button.

| Text                              | Password                              | Visible Password                        |
| --------------------------------- | ------------------------------------- | --------------------------------------- |
| ![](./screenshots/text-input.png) | ![](./screenshots/password-input.png) | ![](./screenshots/visible-password.png) |

| Clearable                              | Error                              | Disabled                              |
| -------------------------------------- | ---------------------------------- | ------------------------------------- |
| ![](./screenshots/clearable-input.png) | ![](./screenshots/error-input.png) | ![](./screenshots/disabled-input.png) |

### Toast

Notifications with auto-dismiss. Four variants: success, error, warning, info. Uses `ToastProvider` + `useToast` hook.

| Success                              | Error                              | Warning                              | Info                              |
| ------------------------------------ | ---------------------------------- | ------------------------------------ | --------------------------------- |
| ![](./screenshots/success-toast.png) | ![](./screenshots/error-toast.png) | ![](./screenshots/warning-toast.png) | ![](./screenshots/info-toast.png) |

### Sidebar Menu

Slides from the right. Nested items with accordion. Closes on backdrop click.

![](./screenshots/sidebar.png)

### FormField

Generic wrapper that connects `Input` with React Hook Form via `useController`.

## Project Structure

```
src/
├── assets/icons/          # SVG icons
├── components/
│   ├── FormField/         # RHF integration wrapper
│   ├── Input/
│   ├── SidebarMenu/
│   └── Toast/
├── features/
│   └── signUp/            # SignUpPage, SignUpForm, validation
└── stories/
    ├── Input/
    ├── Feedback/
    └── Navigation/
```

## Storybook

![](./screenshots/storybook.png)

## Scripts

| Command             | What it does       |
| ------------------- | ------------------ |
| `npm run dev`       | Start dev server   |
| `npm run storybook` | Start Storybook    |
| `npm run build`     | Type-check + build |
| `npm run lint`      | Run ESLint         |
| `npm run format`    | Run Prettier       |
