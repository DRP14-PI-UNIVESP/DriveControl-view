import type { IUserRole } from '@/types/user-role.type';
import type { IAuthDomainDTO } from './dtos/auth.domain.dto';
import type { IAuthPersistenceDTO } from './dtos/auth.persistence.dto';

class AuthMapper {
  toDomain(persistence: IAuthPersistenceDTO): IAuthDomainDTO {
    return {
      id: persistence.id,
      name: persistence.name,
      email: persistence.email,
      role: persistence.role as IUserRole,
      token: persistence.token,
    };
  }

  toPersistence(domain: IAuthDomainDTO): IAuthPersistenceDTO {
    return {
      id: domain.id,
      name: domain.name,
      email: domain.email,
      role: domain.role,
      token: domain.token,
    };
  }
}

export const authMapper = new AuthMapper();
