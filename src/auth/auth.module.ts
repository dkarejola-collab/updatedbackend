
import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { UsersModule } from "../users/users.module";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { JwtStrategy } from "./jwt-strategy";
import { JWT_ACCESS_SECRET } from "./jwt.constants";

@Module({
  imports: [
    UsersModule,

    PassportModule.register({
      defaultStrategy: "jwt",
    }),

    JwtModule.register({
      secret: JWT_ACCESS_SECRET,
      signOptions: {
        expiresIn: (process.env.ACCESS_TOKEN_EXPIRES_IN || "900s") as any,
      },
    }),
  ],

  providers: [AuthService, JwtStrategy],

  controllers: [AuthController],

  exports: [JwtModule, PassportModule],
})
export class AuthModule {}
