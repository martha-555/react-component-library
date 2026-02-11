import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useForm } from 'react-hook-form';
import Input from '../../components/Input';

const meta: Meta<typeof Input> = {
  title: 'Input/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'password', 'number', 'email'],
    },
    clearable: { control: 'boolean' },
    disabled: { control: 'boolean' },
    error: { control: 'text' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

function ControlledInput(props: React.ComponentProps<typeof Input>) {
  const [value, setValue] = useState(String(props.value ?? ''));
  return (
    <Input
      {...props}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onClear={() => setValue('')}
    />
  );
}

export const TextInput: Story = {
  args: {
    label: 'Username',
    type: 'text',
    placeholder: 'Enter your username',
  },
  render: (args) => <ControlledInput {...args} />,
};

export const PasswordInput: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
  },
  render: (args) => <ControlledInput {...args} />,
};

export const NumberInput: Story = {
  args: {
    label: 'Age',
    type: 'number',
    placeholder: '0',
  },
  render: (args) => <ControlledInput {...args} />,
};

export const ClearableInput: Story = {
  args: {
    label: 'Search',
    type: 'text',
    clearable: true,
    placeholder: 'Type to search...',
  },
  render: (args) => <ControlledInput {...args} value="Hello World" />,
};

export const WithError: Story = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'name@example.com',
    error: 'Please enter a valid email address',
  },
  render: (args) => <ControlledInput {...args} value="invalid" />,
};

export const Disabled: Story = {
  args: {
    label: 'Read Only',
    type: 'text',
    disabled: true,
    placeholder: 'Cannot edit this',
  },
  render: (args) => <ControlledInput {...args} value="Disabled value" />,
};

interface FormValues {
  email: string;
  password: string;
}

function ReactHookFormDemo() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ mode: 'onBlur' });

  const onSubmit = (data: FormValues) => {
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-80 flex-col gap-4"
    >
      <Input
        label="Email"
        type="email"
        placeholder="name@example.com"
        error={errors.email?.message}
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Invalid email format',
          },
        })}
      />

      <Input
        label="Password"
        type="password"
        placeholder="Min 8 characters"
        error={errors.password?.message}
        {...register('password', {
          required: 'Password is required',
          minLength: {
            value: 8,
            message: 'Password must be at least 8 characters',
          },
        })}
      />

      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
      >
        Submit
      </button>
    </form>
  );
}

export const WithReactHookForm: Story = {
  render: () => <ReactHookFormDemo />,
};
