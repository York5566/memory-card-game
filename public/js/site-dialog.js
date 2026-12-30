// Keep keyboard focus inside a modal, including fallback fullscreen stages.
export function containDialogFocus(dialog) {
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab' || event.ctrlKey || event.altKey || event.metaKey) return;
    event.stopPropagation();
    const controls = [...dialog.querySelectorAll('button,a[href],input,select,textarea,summary,[tabindex]')]
      .filter(node => node.tabIndex >= 0 && !node.disabled && !node.closest('[hidden],[inert]') &&
        node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden');
    const first = controls[0], last = controls.at(-1);
    if (!first) { event.preventDefault(); return; }
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
}
