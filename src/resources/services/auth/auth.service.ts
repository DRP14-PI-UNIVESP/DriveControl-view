import type { IHttpClient } from '@/lib/http-client';
import { authMapper } from './auth.mapper';
import type { IAuthDomainDTO } from './dtos/auth.domain.dto';
import type { IAuthPersistenceDTO } from './dtos/auth.persistence.dto';
import type { ISigninInput } from './auth.type';

export class AuthService {
  private readonly httpClient: IHttpClient;

  constructor(httpClient: IHttpClient) {
    this.httpClient = httpClient;
  }

  async signin(input: ISigninInput): Promise<IAuthDomainDTO> {
    const response = await this.httpClient.post<IAuthPersistenceDTO>('/auth/signin', input);
    return authMapper.toDomain(response.data);
  }

  async getMe(): Promise<IAuthDomainDTO> {
    const response = await this.httpClient.get<IAuthPersistenceDTO>('/auth/me');
    return authMapper.toDomain(response.data);
  }
}
