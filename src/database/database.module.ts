import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';

export const PG_POOL = 'PG_POOL';

@Global()
@Module({
  providers: [
    {
      provide: PG_POOL,
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => {
        const pool = new Pool({
          host: config.get('DB_HOST'),
          port: config.get<number>('DB_PORT'),
          user: config.get('DB_USER'),
          password: config.get('DB_PASSWORD'),
          database: config.get('DB_NAME'),
          max: 10, // tối đa 10 connection
          idleTimeoutMillis: 30000,
        });
        // Test connection khi app start
        const client = await pool.connect();
        console.log('✅ Connected to PostgreSQL');
        client.release();

        return pool;
      },
    },
  ],
  exports: [PG_POOL],
})
export class DatabaseModule {}
