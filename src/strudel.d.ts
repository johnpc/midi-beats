declare module '@strudel/web' {
  export function initStrudel(options?: { prebake?: () => void }): void;
  export function note(pattern: string): Pattern;
  export function s(pattern: string): Pattern;
  export function stack(...patterns: Pattern[]): Pattern;
  export function hush(): void;
  export function samples(source: string | Record<string, string>): void;

  interface Pattern {
    sound(instrument: string): Pattern;
    gain(value: number): Pattern;
    slow(value: number): Pattern;
    lpf(value: number): Pattern;
    delay(value: number): Pattern;
    delaytime(value: number): Pattern;
    room(value: number): Pattern;
    loopAt(seconds: number): Pattern;
    once(): Pattern;
    every(n: number, fn: () => Pattern): Pattern;
    sometimes(fn: () => Pattern): Pattern;
    cpm(value: number): Pattern;
    play(): void;
  }
}
