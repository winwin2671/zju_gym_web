/**
 * Counting body-scroll lock: the mobile menu and the Book modal can both
 * hold it; restoring only when the last holder releases prevents one
 * close from unlocking the other's lock.
 */
let holders = 0;
let prevOverflow = "";

export function acquireScrollLock() {
  if (holders === 0) {
    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  holders += 1;
}

export function releaseScrollLock() {
  holders = Math.max(0, holders - 1);
  if (holders === 0) {
    document.body.style.overflow = prevOverflow;
  }
}
