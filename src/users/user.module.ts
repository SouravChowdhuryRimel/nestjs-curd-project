import { Module } from '@nestjs/common';
import { UserControler } from './user.controller';

@Module({
  controllers: [UserControler],
})
export class UserModule {}
