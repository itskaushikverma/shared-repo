import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button, Input, useToast } from '../../src/index.js';
import { Example } from '../Example.js';
import { Icon } from '../Icon.js';
import calendar from '../icons/calendar.svg?no-inline';
import mail from '../icons/mail.svg?no-inline';
import pin from '../icons/pin.svg?no-inline';
import search from '../icons/search.svg?no-inline';

const CalendarIcon = (props: { className?: string }) => <Icon src={calendar} {...props} />;
const MailIcon = (props: { className?: string }) => <Icon src={mail} {...props} />;
const PinIcon = (props: { className?: string }) => <Icon src={pin} {...props} />;
const SearchIcon = (props: { className?: string }) => <Icon src={search} {...props} />;

const cities = ['Ahmedabad', 'Bengaluru', 'Chennai', 'Delhi', 'Hyderabad', 'Kolkata', 'Mumbai', 'Pune'];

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
          className="grid w-full max-w-100 justify-items-start gap-4"
          onSubmit={submit}
          noValidate
        >
          <Input
            label="Email"
            type="email"
            icon={MailIcon}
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
      <Example title="Dark" wide>
        <div className="dark grid w-full grid-cols-2 gap-x-4 gap-y-6 rounded-xl bg-slate-900 p-6">
          <Input label="Email" type="email" icon={MailIcon} placeholder="you@example.com" />
          <Input label="Password" type="password" placeholder="Enter your password" />
          <Input label="City" icon={PinIcon} suggestions={cities} placeholder="Type a city" />
          <Input
            label="Work email"
            icon={MailIcon}
            defaultValue="asha@"
            error="Enter a valid email address."
          />
        </div>
      </Example>
      <Example title="Password">
        <Input label="Password" type="password" placeholder="Enter your password" />
      </Example>
      <Example title="Suggestions">
        <Input label="City" icon={PinIcon} suggestions={cities} placeholder="Type a city" />
      </Example>
      <Example title="Date">
        <Input label="Start date" type="date" icon={CalendarIcon} />
      </Example>
      <Example title="Number">
        <Input label="Amount" type="number" placeholder="0.00" />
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
        <Input aria-label="Search" type="search" icon={SearchIcon} placeholder="Search" />
      </Example>
    </div>
  );
}
