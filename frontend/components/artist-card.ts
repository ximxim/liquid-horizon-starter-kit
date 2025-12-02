import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * Artist Card Component
 * 
 * A flexible card component for displaying artist information.
 * Mirrors the Liquid artist-card block for progressive enhancement.
 * 
 * Usage in Liquid:
 * ```liquid
 * <artist-card
 *   layout="horizontal"
 *   artist-name="{{ artist.system.title }}"
 *   artist-description="{{ artist.description }}"
 *   avatar-url="{{ artist.avatar.value | image_url: width: 200 }}"
 * ></artist-card>
 * ```
 */
@customElement('artist-card')
export class ArtistCard extends LitElement {
  /**
   * Layout direction: 'horizontal' or 'vertical'
   */
  @property({ type: String })
  layout: 'horizontal' | 'vertical' = 'horizontal';

  /**
   * Artist name to display
   */
  @property({ type: String, attribute: 'artist-name' })
  artistName = '';

  /**
   * Artist description/bio
   */
  @property({ type: String, attribute: 'artist-description' })
  artistDescription = '';

  /**
   * URL for the artist's avatar image
   */
  @property({ type: String, attribute: 'avatar-url' })
  avatarUrl = '';

  /**
   * Avatar size in pixels
   */
  @property({ type: Number, attribute: 'avatar-size' })
  avatarSize = 80;

  /**
   * Gap between elements in pixels
   */
  @property({ type: Number })
  gap = 24;

  /**
   * Whether to show the avatar
   */
  @property({ type: Boolean, attribute: 'show-avatar' })
  showAvatar = true;

  /**
   * Whether to show the description
   */
  @property({ type: Boolean, attribute: 'show-description' })
  showDescription = true;

  static styles = css`
    :host {
      display: block;
      font-family: var(--font-body-family, system-ui, sans-serif);
    }

    .artist-card {
      display: flex;
      gap: var(--card-gap, 24px);
      background-color: var(--card-background, transparent);
      border-radius: var(--card-border-radius, 0);
    }

    .artist-card--horizontal {
      flex-direction: row;
      align-items: flex-start;
    }

    .artist-card--vertical {
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .artist-card__avatar {
      flex-shrink: 0;
      width: var(--avatar-size, 80px);
      height: var(--avatar-size, 80px);
      border-radius: 50%;
      overflow: hidden;
      background-color: rgb(var(--color-background-secondary, 240, 240, 240));
    }

    .artist-card__avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .artist-card__avatar-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: rgb(var(--color-background-secondary, 240, 240, 240));
      color: rgb(var(--color-foreground, 0, 0, 0) / 0.5);
      font-size: calc(var(--avatar-size, 80px) * 0.4);
      font-weight: bold;
      text-transform: uppercase;
    }

    .artist-card__content {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
    }

    .artist-card__name {
      margin: 0;
      font-size: var(--font-size-lg, 1.25rem);
      font-weight: 600;
      color: rgb(var(--color-foreground, 0, 0, 0));
      line-height: 1.3;
    }

    .artist-card__description {
      margin: 0;
      font-size: var(--font-size-base, 1rem);
      color: rgb(var(--color-foreground, 0, 0, 0) / 0.75);
      line-height: 1.5;
    }

    /* Empty state */
    .artist-card--empty {
      padding: 24px;
      border: 2px dashed rgb(var(--color-foreground, 0, 0, 0) / 0.2);
      border-radius: 8px;
      text-align: center;
      color: rgb(var(--color-foreground, 0, 0, 0) / 0.5);
    }
  `;

  /**
   * Get initials from artist name for placeholder
   */
  private _getInitials(): string {
    if (!this.artistName) return '?';
    return this.artistName
      .split(' ')
      .map(word => word.charAt(0))
      .slice(0, 2)
      .join('');
  }

  /**
   * Dispatch event when card is clicked
   */
  private _handleClick() {
    this.dispatchEvent(
      new CustomEvent('artist-card-click', {
        detail: { 
          name: this.artistName,
          description: this.artistDescription 
        },
        bubbles: true,
        composed: true
      })
    );
  }

  render() {
    // Empty state
    if (!this.artistName) {
      return html`
        <div class="artist-card artist-card--empty">
          No artist data provided
        </div>
      `;
    }

    return html`
      <article
        class="artist-card artist-card--${this.layout}"
        style="--card-gap: ${this.gap}px; --avatar-size: ${this.avatarSize}px;"
        @click=${this._handleClick}
      >
        ${this.showAvatar ? html`
          <div class="artist-card__avatar">
            ${this.avatarUrl
              ? html`<img src="${this.avatarUrl}" alt="${this.artistName}" loading="lazy" />`
              : html`<div class="artist-card__avatar-placeholder">${this._getInitials()}</div>`
            }
          </div>
        ` : ''}

        <div class="artist-card__content">
          <h3 class="artist-card__name">${this.artistName}</h3>
          ${this.showDescription && this.artistDescription
            ? html`<p class="artist-card__description">${this.artistDescription}</p>`
            : ''
          }
          <slot></slot>
        </div>
      </article>
    `;
  }
}

// TypeScript declaration for global element registry
declare global {
  interface HTMLElementTagNameMap {
    'artist-card': ArtistCard;
  }
}


