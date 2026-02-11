import { useState, useCallback } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AnimatePresence } from 'framer-motion';
import Toast from '../../components/Toast';
import type { ToastProps } from '../../components/Toast/Toast';
import type { ToastItem, ToastVariant } from '../../components/Toast/types';

const meta: Meta<typeof Toast> = {
  title: 'Feedback/Toast',
  component: Toast,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
    },
    duration: { control: 'number' },
    showCloseButton: { control: 'boolean' },
    message: { control: 'text' },
  },
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof Toast>;

function StaticToast(props: React.ComponentProps<typeof Toast>) {
  const [visible, setVisible] = useState(true);
  if (!visible) {
    return (
      <button
        onClick={() => setVisible(true)}
        className="rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-700 hover:bg-gray-200"
      >
        Show again
      </button>
    );
  }
  return (
    <AnimatePresence>
      <Toast {...props} duration={0} onClose={() => setVisible(false)} />
    </AnimatePresence>
  );
}

export const Success: Story = {
  args: {
    id: 'success-1',
    message: 'Changes saved successfully!',
    variant: 'success',
    showCloseButton: true,
  },
  render: (args: ToastProps) => <StaticToast {...args} />,
};

export const Error: Story = {
  args: {
    id: 'error-1',
    message: 'Something went wrong. Please try again.',
    variant: 'error',
    showCloseButton: true,
  },
  render: (args: ToastProps) => <StaticToast {...args} />,
};

export const Warning: Story = {
  args: {
    id: 'warning-1',
    message: 'Your session will expire in 5 minutes.',
    variant: 'warning',
    showCloseButton: true,
  },
  render: (args: ToastProps) => <StaticToast {...args} />,
};

export const Info: Story = {
  args: {
    id: 'info-1',
    message: 'A new version is available.',
    variant: 'info',
    showCloseButton: true,
  },
  render: (args: ToastProps) => <StaticToast {...args} />,
};

export const ShortDuration: Story = {
  args: {
    id: 'short-1',
    message: 'This will disappear in 1 second!',
    variant: 'info',
    duration: 1000,
  },
  render: (args: ToastProps) => {
    const [visible, setVisible] = useState(true);
    if (!visible) {
      return (
        <button
          onClick={() => setVisible(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Show again (1s duration)
        </button>
      );
    }
    return (
      <AnimatePresence>
        <Toast {...args} onClose={() => setVisible(false)} />
      </AnimatePresence>
    );
  },
};

export const LongDuration: Story = {
  args: {
    id: 'long-1',
    message: 'This will stay for 10 seconds.',
    variant: 'warning',
    duration: 10000,
    showCloseButton: true,
  },
  render: (args: ToastProps) => {
    const [visible, setVisible] = useState(true);
    if (!visible) {
      return (
        <button
          onClick={() => setVisible(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Show again (10s duration)
        </button>
      );
    }
    return (
      <AnimatePresence>
        <Toast {...args} onClose={() => setVisible(false)} />
      </AnimatePresence>
    );
  },
};

export const WithCloseButton: Story = {
  args: {
    id: 'close-1',
    message: 'Click the X to dismiss this notification.',
    variant: 'info',
    showCloseButton: true,
  },
  render: (args: ToastProps) => <StaticToast {...args} />,
};

let playgroundCounter = 0;

function ToastPlayground() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((variant: ToastVariant) => {
    const messages: Record<ToastVariant, string> = {
      success: 'Operation completed successfully!',
      error: 'An error occurred. Please retry.',
      warning: 'Proceed with caution.',
      info: 'Here is some useful information.',
    };

    setToasts((prev) => [
      ...prev,
      {
        id: `playground-${++playgroundCounter}`,
        message: messages[variant],
        variant,
        duration: 3000,
        showCloseButton: true,
      },
    ]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => addToast('success')}
          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          Success
        </button>
        <button
          onClick={() => addToast('error')}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Error
        </button>
        <button
          onClick={() => addToast('warning')}
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600"
        >
          Warning
        </button>
        <button
          onClick={() => addToast('info')}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Info
        </button>
      </div>

      <div className="pointer-events-none fixed bottom-0 right-0 z-50 flex flex-col items-end gap-3 p-6">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <Toast
              key={toast.id}
              id={toast.id}
              message={toast.message}
              variant={toast.variant}
              duration={toast.duration}
              showCloseButton={toast.showCloseButton}
              onClose={removeToast}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export const Playground: Story = {
  render: () => <ToastPlayground />,
};
