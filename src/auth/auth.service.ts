
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { UsersService } from "../users/users.service";
import * as bcrypt from "bcryptjs";
import { JwtService } from "@nestjs/jwt";
import * as jwt from "jsonwebtoken";
import {
  JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET,
} from "./jwt.constants";

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}

  async validateUser(username: string, pass: string) {
    const user = await this.usersService.findByUsername(username);

    if (!user) {
      return null;
    }

    const valid = await bcrypt.compare(pass, user.password);

    if (!valid) {
      return null;
    }

    return {
      id: user.id,
      username: user.username,
      role: user.role,
    };
  }

  async login(user: {
    id: number;
    username: string;
    role: string;
  }) {
    const payload = {
      sub: user.id,
      username: user.username,
      role: user.role,
    };

    const accessToken = this.jwtService.sign(payload, {
      secret: JWT_ACCESS_SECRET,
    });

    const refreshToken = jwt.sign(
      payload,
      JWT_REFRESH_SECRET,
      {
        expiresIn: (process.env.REFRESH_TOKEN_EXPIRES_IN || "7d") as any,
      }
    );

    await this.usersService.setRefreshToken(user.id, refreshToken);

    return {
      accessToken,
      refreshToken,
    };
  }

  async logout(userId: number) {
    await this.usersService.setRefreshToken(userId, null);

    return {
      message: "Logged out successfully",
    };
  }

  async refreshTokens(refreshToken: string) {
    if (!refreshToken) {
      throw new UnauthorizedException("Refresh token is required");
    }

    try {
      const decoded: any = jwt.verify(
        refreshToken,
        JWT_REFRESH_SECRET
      );

      const user = await this.usersService.findById(decoded.sub);

      if (!user) {
        throw new UnauthorizedException("Invalid refresh token");
      }

      const found = await this.usersService.findByRefreshToken(
        refreshToken
      );

      if (!found) {
        throw new UnauthorizedException("Refresh token not found");
      }

      const payload = {
        sub: found.id,
        username: found.username,
        role: found.role,
      };

      const accessToken = this.jwtService.sign(payload, {
        secret: JWT_ACCESS_SECRET,
      });

      const newRefreshToken = jwt.sign(
        payload,
        JWT_REFRESH_SECRET,
        {
          expiresIn: (process.env.REFRESH_TOKEN_EXPIRES_IN || "7d") as any,
        }
      );

      await this.usersService.setRefreshToken(
        found.id,
        newRefreshToken
      );

      return {
        accessToken,
        refreshToken: newRefreshToken,
      };
    } catch {
      throw new UnauthorizedException("Could not refresh tokens");
    }
  }
}
