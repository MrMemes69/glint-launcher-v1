import type { Modpack, PackFilters } from './modrinth';

export type PackSelection = { pack: Modpack; filters: Pick<PackFilters, 'loader' | 'version'> };
