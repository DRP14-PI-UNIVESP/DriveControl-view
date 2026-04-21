import { httpClient } from '@/lib/http-client';
import { AvailabilityService } from './availability.service';

export const availabilityService = new AvailabilityService(httpClient);

export { AvailabilityService } from './availability.service';
export { availabilityMapper } from './availability.mapper';
export { availabilityQueryKeys } from './availability.query-key';
export type { ICreateAvailabilityInput } from './availability.type';
export type { IAvailabilityDomainDTO } from './dtos/availability.domain.dto';
