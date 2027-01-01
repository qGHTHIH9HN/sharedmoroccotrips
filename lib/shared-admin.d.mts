type Env = Record<string, string | undefined>;
export function sharedAdminOrigin(env?: Env): string | null;
export function sharedAdminRedirects(env?: Env): Array<{source: string; destination: string; permanent: boolean}>;
export function sharedAdminRewrites(env?: Env): Array<{source: string; destination: string}>;
export function sharedAdminHeaders(env?: Env): Array<{source: string; headers: Array<{key: string; value: string}>}>;
export function catalogueImage(value: unknown, endpoint: string, env?: Env): string;
