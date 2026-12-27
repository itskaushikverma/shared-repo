import { ButtonDemo } from './demos/ButtonDemo.js';
import { InputDemo } from './demos/InputDemo.js';
import { ToastDemo } from './demos/ToastDemo.js';

export const components = [
  {
    id: 'button',
    name: 'Button',
    description: 'Starts an action. Press one to see the ripple.',
    code: "import { Button } from 'shared-repo';",
    Demo: ButtonDemo,
  },
  {
    id: 'input',
    name: 'Input',
    description: 'A text field with a label, icon, suggestions and error already connected.',
    code: "import { Input } from 'shared-repo';",
    Demo: InputDemo,
  },
  {
    id: 'toast',
    name: 'Toast',
    description: 'A short message that appears over the page and leaves by itself.',
    code: "import { ToastProvider, useToast } from 'shared-repo';",
    Demo: ToastDemo,
  },
];
