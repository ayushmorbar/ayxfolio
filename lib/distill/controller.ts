type ListenerCallback = (event?: Event) => void;

class DistillController {
  listeners: { [key: string]: ListenerCallback } = {};

  constructor() {}

  addEventListener(type: string, callback: ListenerCallback) {
    this.listeners[type] = callback;
    // Also attach to document to catch native events if needed,
    // or we can manage it purely internally.
    // Legacy code attached to document.
    if (typeof document !== 'undefined') {
      document.addEventListener(type, callback);
    }
  }

  removeEventListener(type: string, callback: ListenerCallback) {
    delete this.listeners[type];
    if (typeof document !== 'undefined') {
      document.removeEventListener(type, callback);
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dispatch(type: string, detail?: any) {
    if (typeof document !== 'undefined') {
      const event = new CustomEvent(type, { detail });
      document.dispatchEvent(event);
    }
  }
}

export const Controller = new DistillController();
