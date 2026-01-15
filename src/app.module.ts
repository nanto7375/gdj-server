import { Module } from '@nestjs/common';
import { ConfigDynamicModule } from './configs/config.module';

import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [ConfigDynamicModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
