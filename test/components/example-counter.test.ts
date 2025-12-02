import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import '../../frontend/components/example-counter';
import type { ExampleCounter } from '../../frontend/components/example-counter';

describe('example-counter', () => {
  let element: ExampleCounter;

  beforeEach(async () => {
    element = document.createElement('example-counter') as ExampleCounter;
    document.body.appendChild(element);
    await element.updateComplete;
  });

  afterEach(() => {
    element.remove();
  });

  it('renders with default values', () => {
    const label = element.shadowRoot?.querySelector('.label');
    const value = element.shadowRoot?.querySelector('.value');

    expect(label?.textContent).toBe('Counter');
    expect(value?.textContent).toBe('0');
  });

  it('renders with custom count', async () => {
    element.count = 10;
    await element.updateComplete;

    const value = element.shadowRoot?.querySelector('.value');
    expect(value?.textContent).toBe('10');
  });

  it('renders with custom label', async () => {
    element.label = 'Items in cart';
    await element.updateComplete;

    const label = element.shadowRoot?.querySelector('.label');
    expect(label?.textContent).toBe('Items in cart');
  });

  it('increments count on plus button click', async () => {
    const buttons = element.shadowRoot?.querySelectorAll('button');
    const incrementButton = buttons?.[1]; // Second button is increment

    incrementButton?.click();
    await element.updateComplete;

    expect(element.count).toBe(1);
  });

  it('decrements count on minus button click', async () => {
    element.count = 5;
    await element.updateComplete;

    const buttons = element.shadowRoot?.querySelectorAll('button');
    const decrementButton = buttons?.[0]; // First button is decrement

    decrementButton?.click();
    await element.updateComplete;

    expect(element.count).toBe(4);
  });

  it('respects custom step value', async () => {
    element.step = 5;
    await element.updateComplete;

    const buttons = element.shadowRoot?.querySelectorAll('button');
    const incrementButton = buttons?.[1];

    incrementButton?.click();
    await element.updateComplete;

    expect(element.count).toBe(5);
  });

  it('fires count-changed event on increment', async () => {
    let eventFired = false;
    let eventDetail: { count: number } | null = null;

    element.addEventListener('count-changed', ((e: CustomEvent) => {
      eventFired = true;
      eventDetail = e.detail;
    }) as EventListener);

    const buttons = element.shadowRoot?.querySelectorAll('button');
    const incrementButton = buttons?.[1];

    incrementButton?.click();
    await element.updateComplete;

    expect(eventFired).toBe(true);
    expect(eventDetail?.count).toBe(1);
  });

  it('fires count-changed event on decrement', async () => {
    element.count = 10;
    await element.updateComplete;

    let eventDetail: { count: number } | null = null;

    element.addEventListener('count-changed', ((e: CustomEvent) => {
      eventDetail = e.detail;
    }) as EventListener);

    const buttons = element.shadowRoot?.querySelectorAll('button');
    const decrementButton = buttons?.[0];

    decrementButton?.click();
    await element.updateComplete;

    expect(eventDetail?.count).toBe(9);
  });

  it('accepts count attribute from HTML', async () => {
    const newElement = document.createElement('example-counter') as ExampleCounter;
    newElement.setAttribute('count', '42');
    document.body.appendChild(newElement);
    await newElement.updateComplete;

    expect(newElement.count).toBe(42);

    const value = newElement.shadowRoot?.querySelector('.value');
    expect(value?.textContent).toBe('42');

    newElement.remove();
  });

  it('allows negative counts', async () => {
    const buttons = element.shadowRoot?.querySelectorAll('button');
    const decrementButton = buttons?.[0];

    decrementButton?.click();
    await element.updateComplete;

    expect(element.count).toBe(-1);
  });
});

