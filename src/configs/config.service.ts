import { plainToInstance, Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsNumber,
  IsOptional,
  validateSync,
} from 'class-validator';

export enum DatabaseDialect {
  Mysql = 'mysql',
}

export enum Environment {
  Development = 'development',
  Production = 'production',
  Local = 'local',
  Test = 'test',
}

export class EnvironmentVariables {
  @IsOptional()
  @IsIn([
    Environment.Development,
    Environment.Production,
    Environment.Local,
    Environment.Test,
  ])
  GDJ_ENV: Environment = Environment.Development;

  @Type(() => Number)
  @IsOptional()
  @IsNumber({ allowInfinity: false, allowNaN: false })
  GDJ_PORT: number = 3000;

  GDJ_SERVER_VERSION: string;

  @IsOptional()
  GDJ_LOG_LEVEL: 'error' | 'warn' | 'info' | 'verbose' | 'debug' = 'info';

  // Database Information
  GDJ_MYSQL_DB: string;

  GDJ_MYSQL_DB_USER: string;

  GDJ_MYSQL_DB_PASSWORD: string;

  GDJ_MYSQL_DB_HOST: string;

  GDJ_MYSQL_DB_PORT: number;

  GDJ_JWT_SECRET: string;

  GDJ_JWT_REFRESH_SECRET: string;

  @Type(() => String)
  @Transform(({ value }) => {
    return value
      .split(',')
      .map((v: string) => Number(v))
      .reduce((acc: number, curr: number) => acc * curr, 1);
  })
  GDJ_JWT_ACCESS_LIFETIME: number;

  @Type(() => String)
  @Transform(({ value }) => {
    return value
      .split(',')
      .map((v: string) => Number(v))
      .reduce((acc: number, curr: number) => acc * curr, 1);
  })
  GDJ_JWT_REFRESH_LIFETIME: number;

  @Type(() => String)
  @Transform(({ value }) => {
    return value
      .split(',')
      .map((v: string) => Number(v))
      .reduce((acc: number, curr: number) => acc * curr, 1);
  })
  GDJ_JWT_REFRESH_TOKEN_RENEWAL_PERIOD: number;

  // Timezone / Locale -> 서버별로 설정시 변경
  @IsOptional()
  GDJ_TZ: string = 'Asia/Seoul';
  @IsOptional()
  GDJ_LOCALE: string = 'ko-KR';

  @Type(() => String)
  @Transform(({ value }) => {
    if (value === 'true') return true;
    else return false;
  })
  @IsOptional()
  @IsBoolean()
  GDJ_DB_SYNC: boolean = false;

  @Type(() => Number)
  @IsNumber({ allowInfinity: false, allowNaN: false })
  GDJ_BYCRYPT_SALT: number;

  GDJ_REDIS_HOST: string;

  @Type(() => Number)
  @IsNumber({ allowInfinity: false, allowNaN: false })
  GDJ_REDIS_PORT: number;

  @Type(() => Number)
  @IsNumber({ allowInfinity: false, allowNaN: false })
  GDJ_SIGNIN_FAILED_ATTEMPTS_CLEAR_TTL: number;

  GDJ_S3_PUBLIC_ACCESS_KEY_ID = '';

  GDJ_S3_PUBLIC_SECRET_ACCESS_KEY = '';

  GDJ_S3_PRIVATE_ACCESS_KEY_ID = '';

  GDJ_S3_PRIVATE_SECRET_ACCESS_KEY = '';

  GDJ_S3_BUCKET = '';

  GDJ_S3_REGION = '';

  GDJ_FIREBASE_PROJECT_ID = '';

  GDJ_FIREBASE_PRIVATE_KEY = '';

  GDJ_FIREBASE_CLIENT_EMAIL = '';
}

export const validateConfig = (env: Record<string, any>) => {
  const envInstance = plainToInstance(EnvironmentVariables, env, {
    enableImplicitConversion: true,
    exposeDefaultValues: true,
    exposeUnsetFields: true,
  });

  validateSync(envInstance, {
    enableDebugMessages: true,
  });

  return envInstance;
};
