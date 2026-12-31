import { DialogComponent, DialogOpenEvent, DialogCloseEvent } from '@theme/dialog';

/**
 * Custom dialog component for the User Guide / Size Guide block.
 * Extends Horizon's DialogComponent and resets embedded video playback on close.
 */
export class UserGuideDialog extends DialogComponent {
  connectedCallback() {
    super.connectedCallback();

    this.addEventListener(DialogOpenEvent.eventName, this.#handleOpen);
    this.addEventListener(DialogCloseEvent.eventName, this.#handleClose);
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    this.removeEventListener(DialogOpenEvent.eventName, this.#handleOpen);
    this.removeEventListener(DialogCloseEvent.eventName, this.#handleClose);
  }

  #handleOpen = () => {
    const iframe = this.querySelector('iframe[data-user-guide-video]');
    if (!(iframe instanceof HTMLIFrameElement)) return;

    const dataSrc = iframe.dataset.src;
    if (dataSrc && iframe.getAttribute('src') !== dataSrc) {
      iframe.setAttribute('src', dataSrc);
    }
  };

  #handleClose = () => {
    const iframe = this.querySelector('iframe[data-user-guide-video]');
    if (!(iframe instanceof HTMLIFrameElement)) return;

    // Clear src on close so embedded video playback stops completely without autoplay on next open
    iframe.removeAttribute('src');
  };
}

if (!customElements.get('user-guide-dialog')) {
  customElements.define('user-guide-dialog', UserGuideDialog);
}
