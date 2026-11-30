import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { FinesService } from './fines.service';
import { FinesController } from './fines.controller';
import { DatabaseModule } from '../database/database.module';

@Module({
    imports: [
        DatabaseModule,
        PassportModule.register({ defaultStrategy: 'jwt' }),
],
    controllers: [FinesController],
    providers: [FinesService],
    exports: [FinesService],
})
export class FinesModule {}