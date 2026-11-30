import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { BooksModule } from './books/books.module';
import { TransactionsModule } from './transactions/transactions.module';
import { FinesModule } from './fines/fines.module';

@Module({
imports: [DatabaseModule, UsersModule, AuthModule, BooksModule, TransactionsModule, FinesModule],
})

export class AppModule {}