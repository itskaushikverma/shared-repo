# shared-repo

Shared React components, written in TypeScript and styled with Tailwind CSS. Works with React 19 and later.

## Install

```sh
npm i github:itskaushikverma/shared-repo#v0.2.0
```

The part after `#` is the release tag. npm builds the library during the install. Your project needs `react` and `react-dom` 19 or later.

**npm 12 and later** block Git dependencies by default (`EALLOWGIT`). Add this to an `.npmrc` file in the project that installs the library:

```ini
allow-git=root
```

npm may also warn that the `prepare` script of `shared-repo` is not covered by `allowScripts`. You can ignore this: the library is already built at that point.

## Usage

Import the stylesheet once, for example in `main.jsx`, before your own CSS:

```js
import 'shared-repo/style.css';
import './index.css';
```

Your project does not need Tailwind: the stylesheet is already compiled. If it does use Tailwind v4, your own classes always win over the components' own, such as `<Input className="rounded-full" />`. If you changed a built-in Tailwind size in your theme, such as `--text-sm` or `--spacing`, the components follow it wherever your project uses the same class. Without Tailwind, pass a class from your own CSS.

The styles are in CSS layers, so any CSS of yours outside a layer overrides them. A global reset such as `* { margin: 0; padding: 0; }` removes the components' padding. Put it in the `base` layer to avoid that:

```css
@layer base {
  * {
    margin: 0;
    padding: 0;
  }
}
```

Then use the components:

```jsx
import { Button, Input } from 'shared-repo';

export function SignupForm() {
  return (
    <form>
      <Input label="Email" type="email" name="email" helperText="We never share it." />
      <Button type="submit">Sign up</Button>
    </form>
  );
}
```

### TypeScript

Types are included, and plain JavaScript projects work too. You can import the prop types to build on them:

```tsx
import { Button, type ButtonProps } from 'shared-repo';

export function DeleteButton(props: ButtonProps) {
  return <Button className="rounded-lg bg-red-600 px-3 py-1.5 text-white" {...props} />;
}
```

`InputProps`, `ToastOptions` and `ToastProviderProps` are available as well.

If TypeScript cannot find declarations for `shared-repo/style.css`, add `/// <reference types="vite/client" />` to `src/vite-env.d.ts`. Without Vite, declare it yourself: `declare module '*.css';`.

## Components

`Button` and `Input` accept every native prop of their element, including `ref`.

### Button

A button with [HeroUI](https://heroui.com)'s press ripple and a loading spinner. HeroUI does not need to be installed.

It has no colors, padding or border of its own. Style it with `className`:

```jsx
<Button className="rounded-lg bg-black px-3 py-1.5 text-white enabled:hover:bg-black/80">Save</Button>
<Button className="rounded-lg border border-gray-300 px-3 py-1.5 enabled:hover:bg-gray-100">Cancel</Button>
<Button className="size-9 justify-center rounded-full bg-black p-0 text-white" aria-label="Search">
  <SearchIcon className="size-4" />
</Button>
```

| Prop               | Type                              | Default    | Description                                             |
| ------------------ | --------------------------------- | ---------- | ------------------------------------------------------- |
| `className`        | `string`                          | –          | Your classes for the button                             |
| `loading`          | `boolean`                         | `false`    | Shows a spinner in place of icons                       |
| `spinnerClassName` | `string`                          | –          | Your classes for the spinner, such as `size-5`          |
| `disabled`         | `boolean`                         | `false`    | Disables the button                                     |
| `disableRipple`    | `boolean`                         | `false`    | Turns off the ripple                                    |
| `type`             | `'button' \| 'submit' \| 'reset'` | `'button'` | Native type. Use `submit` to submit forms               |

- `loading` does not disable the button. Pass `disabled` too, to prevent a second click.
- Use `enabled:hover:` for hover styles, so that disabled buttons do not react.
- Give icons a size, such as `size-4`. For an icon-only button, add an `aria-label`.
- The ripple is off for people who prefer reduced motion.

### Input

| Prop          | Type                    | Default   | Description                                                             |
| ------------- | ----------------------- | --------- | ----------------------------------------------------------------------- |
| `label`       | `ReactNode`             | –         | Label linked to the input. Without it, pass `aria-label`                |
| `icon`        | `ComponentType \| null` | –         | Icon component, such as one from `lucide-react`. It gets a `className`  |
| `suggestions` | `string[]`              | –         | Shows the entries that contain the typed text in a list below the input |
| `error`       | `ReactNode`             | –         | Error message. Also marks the input as invalid                          |
| `helperText`  | `ReactNode`             | –         | Hint below the input. Stays visible next to an error                    |
| `id`          | `string`                | generated | Id of the `<input>`                                                     |
| `className`   | `string`                | –         | Extra class for the `<input>`, not its wrapper                          |

```jsx
<Input label="Email" type="email" icon={Mail} placeholder="you@example.com" />
<Input label="Password" type="password" />
<Input label="City" icon={MapPin} suggestions={['Delhi', 'Mumbai', 'Pune']} />
```

- The icon moves from the left to the right when the input is focused or filled.
- `type="password"` has a lock icon and a button that shows the password. Pass `icon` to change the lock, or `icon={null}` to remove it.
- `type="number"` has no arrows and accepts decimals. Pass `step={1}` for whole numbers only.
- Date and time inputs open their picker when clicked anywhere.

With [React Hook Form](https://react-hook-form.com), spread `register` and pass the error message. Suggestions update the form too, so `setValue` is not needed:

```jsx
<Input label="City" suggestions={cities} error={errors.city?.message} {...register('city', { required: 'Enter a city.' })} />
```

### Toast

Toasts come from [`react-toast-kit-js`](https://www.npmjs.com/package/react-toast-kit-js), which is installed with this library. Import everything from `shared-repo`; you don't need to install the toast package yourself. It adds its own styles, so there is no extra CSS file to import.

Wrap your app in `ToastProvider` once, then call `useToast()` in any component inside it:

```jsx
import { Button, ToastPosition, ToastProvider, useToast } from 'shared-repo';
import 'shared-repo/style.css';

function SaveButton() {
  const toast = useToast();

  return <Button onClick={() => toast.success('Saved')}>Save</Button>;
}

export default function App() {
  return (
    <ToastProvider position={ToastPosition.TopRight}>
      <SaveButton />
    </ToastProvider>
  );
}
```

| Method                                       | Description   |
| -------------------------------------------- | ------------- |
| `toast.normal(message, durationOrOptions?)`  | Normal toast  |
| `toast.success(message, durationOrOptions?)` | Success toast |
| `toast.error(message, durationOrOptions?)`   | Error toast   |

A number sets the duration in milliseconds (default `4000`). For all options, such as `position` and `showCopyButton`, see the [`react-toast-kit-js` README](https://github.com/itskaushikverma/React-Toast-Kit#readme). The `--ui-*` variables below do not affect toasts.

## Theming

`Input` uses these CSS variables. Override any of them in your project:

```css
:root {
  --ui-color-border: #7c3aed;
  --ui-color-focus: #7c3aed;
  --ui-radius: 6px;
}
```

For dark mode, add the class `dark` to `<html>`, as in shadcn/ui. `Input` adapts by itself. `Button` has no colors of its own, so style it for dark mode with your own classes.

| Variable                | Default   | Used for                                 |
| ----------------------- | --------- | ---------------------------------------- |
| `--ui-color-surface`    | `#ffffff` | Background                               |
| `--ui-color-text`       | `#111827` | Text and label                           |
| `--ui-color-text-muted` | `#4b5563` | Helper text, placeholder, icon           |
| `--ui-color-border`     | `#6b7280` | Border                                   |
| `--ui-color-error`      | `#b91c1c` | Error message, and text, border and icon |
| `--ui-color-focus`      | `#2563eb` | Border and icon while focused            |
| `--ui-color-popover`    | `#ffffff` | Background of the suggestions            |
| `--ui-color-highlight`  | `#f1f5f9` | Highlighted suggestion                   |
| `--ui-radius`           | `12px`    | Corner radius                            |

## Upgrading from 0.1.0

`Button` no longer has a look of its own. Check these in your project:

- **Style every `Button` with `className`.** Without it, a button is plain text in a Tailwind project.
- **`variant` and `size` are gone.** Remove them and use `className` instead. For the old primary button, use `className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white enabled:hover:bg-blue-700"`.
- **`loading` no longer disables the button.** Pass `disabled` as well.
- **Variables:** the `--ui-*` variables only affect `Input` now.
- **Dark mode:** if your project already puts a `dark` class on the page, `Input` now switches to dark colors there.

## Development

```sh
npm install
npm run dev     # opens a demo of every component
npm run build
```

The demo page is in `demo/`. It uses the source directly, so it updates as you edit, and it is not part of the installed package.

The build also checks the types and fails on a type error.

### Add a component

1. Create `src/components/Card.tsx`.
2. Export a `CardProps` interface that extends the native element's props. Pass the remaining props to the native element, and merge `className`. `Button.tsx` is a good template.
3. Style it with normal Tailwind classes, and combine them with `className` using `cn` from the `cn` package, so that a project's classes win. Write class names out in full, because Tailwind cannot find names built from variables. For colors, add a `--ui-*` variable to `:root` and `.dark` in `src/style.css`, and use it directly in a class: `bg-(--ui-color-surface)`. For dark mode, change the variable in `.dark` instead of using `dark:` classes. Do not pair a plain class with a state that changes the same property: write `not-disabled:cursor-pointer disabled:cursor-not-allowed`, not `cursor-pointer disabled:cursor-not-allowed`, because a project that also uses `cursor-pointer` would override the disabled one.
4. Export the component and its type from `src/index.ts`. The path ends in `.js` even though the file is `.tsx`:

   ```ts
   export { Card } from './components/Card.js';
   export type { CardProps } from './components/Card.js';
   ```

5. Write a demo for it in `demo/demos/CardDemo.tsx` and add it to the list in `demo/components.ts`, which fills the side panel.
6. Add a props table to this README and run `npm run build`.

### Release a version

Commit your changes, then run:

```sh
npm version patch   # fixes only; use minor for new features or breaking changes
git push --follow-tags
```

`npm version` updates `package.json`, commits, and creates the tag. Projects upgrade by installing the new tag:

```sh
npm i github:itskaushikverma/shared-repo#v0.2.1
```

Do not move or reuse a published tag: projects that already installed it will not pick up the change.
