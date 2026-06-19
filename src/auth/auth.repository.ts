import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';
import { PG_POOL } from 'src/database/database.module';
import { UserRecord } from 'src/common/types/db.types';

@Injectable()
export class AuthRepository {
  constructor(@Inject(PG_POOL) private pool: Pool) {}

  async findByEmail(email: string): Promise<UserRecord | null> {
    const { rows } = await this.pool.query<UserRecord>(
      'SELECT * FROM users WHERE email = $1',
      [email],
    );

    return rows[0] ?? null;
  }

  async createUser(
    email: string,
    hashedPassword: string,
    role: string,
  ): Promise<UserRecord> {
    const { rows } = await this.pool.query<UserRecord>(
      `INSERT INTO users (email, password, role)
            VALUES ($1, $2, $3)
            RETURNING id, email, role, created_at
        `,
      [email, hashedPassword, role],
    );

    return rows[0];
  }
}
