export { UprofileClient } from './client';
export type { BootstrapOptions } from './client';
export type { Profile } from './types/profile';
export type { MemoryEntry } from './types/memory';
export type { TrustScore } from './types/trust';
export type { AccessGrant } from './types/access';

import { UprofileClient } from './client';

export const Uprofile = UprofileClient;

export default UprofileClient;
