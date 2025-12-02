import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * An example Lit web component that demonstrates the setup.
 * 
 * This counter component shows:
 * - Reactive properties with @property decorator
 * - CSS custom properties that pierce Shadow DOM
 * - Custom events for parent communication
 * - TypeScript type declarations
 * 
 * Usage in Liquid:
 * ```liquid
 * <example-counter 
 *   count="5" 
 *   label="Items in cart"
 * ></example-counter>
 * ```
 */
@customElement('example-counter')
export class ExampleCounter extends LitElement {
  /**
   * The current count value
   */
  @property({ type: Number })
  count = 0;

  /**
   * Optional label to display above the counter
   */
  @property({ type: String })
  label = 'Counter';

  /**
   * The step value for increment/decrement
   */
  @property({ type: Number })
  step = 1;

  static styles = css`
    :host {
      display: block;
      font-family: var(--font-body-family, system-ui, sans-serif);
    }

    .counter {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--spacing-sm, 1rem);
      padding: var(--lit-card-padding, 1.5rem);
      background: var(--lit-card-bg, white);
      border-radius: var(--lit-card-radius, 8px);
      box-shadow: var(--lit-card-shadow, 0 2px 4px rgba(0, 0, 0, 0.1));
    }

    .label {
      font-size: var(--lit-font-size-base, 1rem);
      color: rgb(var(--color-foreground, 0, 0, 0));
      margin: 0;
    }

    .value {
      font-size: var(--lit-font-size-xl, 1.5rem);
      font-weight: bold;
      color: rgb(var(--color-foreground, 0, 0, 0));
      min-width: 3rem;
      text-align: center;
    }

    .controls {
      display: flex;
      gap: var(--spacing-sm, 1rem);
    }

    button {
      background: var(--lit-btn-primary-bg, rgb(var(--color-button, 0, 0, 0)));
      color: var(--lit-btn-primary-text, rgb(var(--color-button-text, 255, 255, 255)));
      padding: var(--lit-btn-padding, 0.75rem 1.5rem);
      border: none;
      border-radius: var(--lit-btn-radius, 4px);
      cursor: pointer;
      font-size: var(--lit-font-size-base, 1rem);
      font-family: inherit;
      transition: opacity var(--lit-transition-fast, 150ms ease);
    }

    button:hover {
      opacity: 0.9;
    }

    button:active {
      opacity: 0.8;
    }

    button:focus-visible {
      outline: 2px solid rgb(var(--color-foreground, 0, 0, 0));
      outline-offset: 2px;
    }
  `;

  render() {
    return html`
      <div class="counter">
        <p class="label">${this.label}</p>
        <span class="value">${this.count}</span>
        <div class="controls">
          <button @click=${this._decrement} aria-label="Decrease count">
            −
          </button>
          <button @click=${this._increment} aria-label="Increase count">
            +
          </button>
        </div>
      </div>
    `;
  }

  private _increment() {
    this.count += this.step;
    this._dispatchCountChange();
  }

  private _decrement() {
    this.count -= this.step;
    this._dispatchCountChange();
  }

  /**
   * Dispatches a custom event when the count changes.
   * This allows parent elements or Liquid templates to react to changes.
   */
  private _dispatchCountChange() {
    this.dispatchEvent(
      new CustomEvent('count-changed', {
        detail: { count: this.count },
        bubbles: true,
        composed: true // Crosses Shadow DOM boundary
      })
    );
  }
}

// TypeScript declaration for global element registry
declare global {
  interface HTMLElementTagNameMap {
    'example-counter': ExampleCounter;
  }
}

