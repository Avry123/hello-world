import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';
import { AuthModule } from './auth/auth.module';
import { AttendanceModule } from './attendance/attendance.module';
import { AttendanceEntity } from './attendance/attendance.entity/attendance.entity';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'aws-1-ap-south-1.pooler.supabase.com',
      port: 6543,
      username: 'postgres.djmqgxqvsjiyteoropyz',
      password: 'avrydheathens@123',
      database: 'postgres',
      ssl: {
        rejectUnauthorized: false
      },
      extra: {
        options: 'pgbouncer=true'
      },
      synchronize: true,
      entities: [User, AttendanceEntity]
    }),
    UsersModule,
    AuthModule,
    AttendanceModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})

export class AppModule { 
  constructor(private dataSource : DataSource) {}
}
