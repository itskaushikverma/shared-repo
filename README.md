# shared-repo

Shared React components, written in plain JavaScript and styled with Tailwind CSS. Works with React 19 and later.

## Install

```sh
npm i github:itskaushikverma/shared-repo#v0.1.0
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

Your project does not need Tailwind: the stylesheet is already compiled. If it does use Tailwind v4, you can restyle components with your own classes, such as `<Button className="mt-4 bg-red-500">`.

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

## Components

`Button` and `Input` accept every native prop of their element, and forward `ref` to it.

### Button

| Prop        | Type                              | Default     | Description                              |
| ----------- | --------------------------------- | ----------- | ---------------------------------------- |
| `variant`   | `'primary' \| 'secondary'`        | `'primary'` | Visual style                             |
| `size`      | `'sm' \| 'md' \| 'lg'`            | `'md'`      | Button size                              |
| `loading`   | `boolean`                         | `false`     | Shows a spinner and disables the button  |
| `disabled`  | `boolean`                         | `false`     | Disables the button                      |
| `type`      | `'button' \| 'submit' \| 'reset'` | `'button'`  | Native type. Use `submit` to submit forms |
| `className` | `string`                          | –           | Extra class for the `<button>`           |

### Input

| Prop         | Type        | Default   | Description                                               |
| ------------ | ----------- | --------- | --------------------------------------------------------- |
| `label`      | `ReactNode` | –         | Label linked to the input. Without it, pass `aria-label`  |
| `error`      | `ReactNode` | –         | Error message. Also marks the input as invalid            |
| `helperText` | `ReactNode` | –         | Hint below the input. Stays visible next to an error      |
| `id`         | `string`    | generated | Id of the `<input>`                                       |
| `className`  | `string`    | –         | Extra class for the `<input>`, not its wrapper            |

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

Override any of these CSS variables in your project:

```css
:root {
  --ui-color-primary: #7c3aed;
  --ui-color-primary-hover: #6d28d9;
  --ui-radius: 12px;
}
```

| Variable                   | Default   | Used for                      |
| -------------------------- | --------- | ----------------------------- |
| `--ui-color-primary`       | `#2563eb` | Primary button background     |
| `--ui-color-primary-hover` | `#1d4ed8` | Primary button hover          |
| `--ui-color-on-primary`    | `#ffffff` | Primary button text           |
| `--ui-color-surface`       | `#ffffff` | Secondary button, input       |
| `--ui-color-surface-hover` | `#f3f4f6` | Secondary button hover        |
| `--ui-color-text`          | `#111827` | Text                          |
| `--ui-color-text-muted`    | `#4b5563` | Helper text, placeholder      |
| `--ui-color-border`        | `#6b7280` | Borders                       |
| `--ui-color-error`         | `#b91c1c` | Error text and border         |
| `--ui-color-focus`         | `#2563eb` | Keyboard focus outline        |
| `--ui-radius`              | `6px`     | Border radius                 |

## Development

```sh
npm install
npm run build
```

### Add a component

1. Create `src/components/Card.jsx`.
2. Use `forwardRef`, pass the remaining props to the native element, and merge `className`. `Button.jsx` is a good template.
3. Style it with Tailwind classes that start with `ui:`, such as `ui:flex` or `ui:hover:bg-primary`. Write class names out in full, because Tailwind cannot find names built from variables. Colors and the radius are in `@theme` in `src/style.css`: `--color-primary` there becomes the class `ui:bg-primary` and the variable `--ui-color-primary`.
4. Export it from `src/index.js`: `export { Card } from './components/Card.jsx';`
5. Add a props table to this README and run `npm run build`.

### Release a version

The first release uses the version already in `package.json`, so it only needs a tag:

```sh
git tag v0.1.0
git push -u origin main v0.1.0
```

For later releases, commit your changes, then run:

```sh
npm version patch   # or minor, or major
git push --follow-tags
```

`npm version` updates `package.json`, commits, and creates the tag. Projects upgrade by installing the new tag:

```sh
npm i github:itskaushikverma/shared-repo#v0.1.1
```

Do not move or reuse a published tag: projects that already installed it will not pick up the change.
