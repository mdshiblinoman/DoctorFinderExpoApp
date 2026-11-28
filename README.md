# DoctorFinderExpoApp

## AI medical assistant

Create a new OpenRouter API key in [OpenRouter](https://openrouter.ai/settings/keys), copy `.env.example` to `.env`, and set `EXPO_PUBLIC_OPENROUTER_API_KEY` to that key. Restart Expo after changing `.env` (use `npx expo start --clear` if the change is not picked up).

The assistant uses `google/gemini-3.8-flash` through OpenRouter. `EXPO_PUBLIC_` values are included in the client app bundle and are not secret. Restrict the key and its usage in OpenRouter; use a server-side proxy for production apps that need to keep the key private.
