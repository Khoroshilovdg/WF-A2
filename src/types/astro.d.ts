// src/types/astro.d.ts

declare module 'astro:server' {
  export function redirect(url: string): never;
  export function setHeaders(headers: Record<string, string>): void;
  export function setCookie(name: string, value: string, options?: any): void;
  export function getCookie(name: string): string | undefined;
}

declare module 'astro:client' {
  // Если понадобится позже — можно добавить тут
}

declare module 'astro:context' {
  export interface AstroGlobal {
    url: URL;
    site: string | undefined;
    base: string;
  }
}