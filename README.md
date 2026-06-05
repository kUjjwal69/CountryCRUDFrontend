# Country CRUD - Angular UI

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Configure API URL:
   - Open `src/app/services/country.service.ts`, `state.service.ts`, `city.service.ts`
   - Update `baseUrl` if your backend runs on a port different from `5049`

3. Enable CORS on your .NET backend (if not already done):
   In `Program.cs`, add before `app.Run()`:
   ```csharp
   builder.Services.AddCors(options => {
     options.AddDefaultPolicy(policy => {
       policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
     });
   });
   // ...
   app.UseCors();
   ```

4. Start the Angular app:
   ```
   npm start
   ```
   Open http://localhost:4200

## Features

- **Countries** tab: Add, Edit, Delete countries (CountryName, CountryCode)
- **States** tab: Add, Edit, Delete states with Country dropdown
- **Cities** tab: Add, Edit, Delete cities with State dropdown
