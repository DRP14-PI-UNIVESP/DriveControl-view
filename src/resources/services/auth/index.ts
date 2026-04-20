import { httpClient } from '@/lib/http-client';
import { AuthService } from './auth.service';

export const authService = new AuthService(httpClient);

export { AuthService } from './auth.service';
export { authMapper } from './auth.mapper';
export { authQueryKeys } from './auth.query-key';
export type { ISigninInput } from './auth.type';
export type { IAuthDomainDTO } from './dtos/auth.domain.dto';
export type { IAuthPersistenceDTO } from './dtos/auth.persistence.dto';
