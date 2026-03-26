/**
 * Temporary fallback for runtimes where global WeakRef is not available.
 * Mirrors the app-level workaround used in production apps.
 */
type WeakRefLike<T extends object> = {
  deref(): T | undefined;
};

type WeakRefLikeConstructor = new <T extends object>(
  target: T,
) => WeakRefLike<T>;

const g = globalThis as typeof globalThis & {
  WeakRef?: WeakRefLikeConstructor;
};

if (typeof g.WeakRef === 'undefined') {
  console.warn(
    '[weakref-polyfill] global.WeakRef is missing; using temporary fallback.',
  );
  g.WeakRef = class WeakRefPolyfill<T extends object> {
    private readonly _target: T;

    constructor(target: T) {
      if (
        target !== null &&
        typeof target !== 'object' &&
        typeof target !== 'function'
      ) {
        throw new TypeError('Invalid WeakRef target');
      }
      this._target = target;
    }

    deref(): T | undefined {
      return this._target;
    }
  } as WeakRefLikeConstructor;
}
