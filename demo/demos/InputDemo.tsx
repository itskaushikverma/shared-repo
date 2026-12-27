import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button, Input, useToast } from '../../src/index.js';
import { Example } from '../Example.js';

export function InputDemo() {
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    toast.success(`Signed up as ${email}`);
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      <Example title="Try it" wide>
        <form
          className="grid w-full max-w-100 justify-items-start gap-4 [&>div]:w-full"
          onSubmit={submit}
          noValidate
        >
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={error}
            helperText="Submit an invalid address to see the error."
          />
          <Button
            type="submit"
            className="cursor-pointer rounded-[10px] border border-transparent bg-[#13201d] px-2.5 py-[5px] text-sm font-medium text-white transition-colors hover:bg-[#13201d]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b7a6f]"
          >
            Sign up
          </Button>
        </form>
      </Example>
      <Example title="Label">
        <Input label="Full name" placeholder="Asha Rao" />
      </Example>
      <Example title="Helper text">
        <Input label="Username" helperText="Letters and numbers only." />
      </Example>
      <Example title="Error">
        <Input label="City" error="Enter a city." />
      </Example>
      <Example title="Error and helper text">
        <Input
          label="Password"
          type="password"
          defaultValue="1234"
          error="Too short."
          helperText="Use at least 8 characters."
        />
      </Example>
      <Example title="Disabled">
        <Input label="Plan" defaultValue="Free" disabled />
      </Example>
      <Example title="No visible label">
        <Input aria-label="Search" type="search" placeholder="Search" />
      </Example>
    </div>
  );
}
