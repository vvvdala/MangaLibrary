import 'dotenv/config';
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/user.js";
import tokenService from "../service/token-service.js";
import UserDto from '../dtos/user-dto.js';

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${process.env.API_URL}/api/google/callback`,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;
        const name = profile.displayName;
        const providerId = profile.id;
        const avatar = profile.photos?.[0]?.value || null;

        let user = await User.query().findOne({ provider_id: providerId });

        if (!user) {
          user = await User.query().insert({
            email,
            password: null,
            isActivated: true,
            provider: "google",
            provider_id: providerId,
            avatar,
            name,
          });
        }
        const userDto = new UserDto(user);
        const tokens = tokenService.generateTokens({ ...userDto });
        await tokenService.saveToken(userDto.id, tokens.refreshToken);

        return done(null, { user, tokens });

      } catch (error) {
        return done(error, null);
      }
    }
  )
);
