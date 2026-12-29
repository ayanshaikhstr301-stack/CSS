# Practical No. 4 – Angular Development Environment & "Good Morning" Message

## Step-by-Step Setup

1. Install Node.js LTS from https://nodejs.org/ and verify:
   ```bash
   node -v
   npm -v
   ```

2. Install Angular CLI globally and verify:
   ```bash
   npm install -g @angular/cli
   ng version
   ```

3. Create the Angular project:
   ```bash
   ng new morningApp
   ```
   - Would you like to add Angular routing? **No**
   - Which stylesheet format? **CSS**

4. Navigate into the project and copy the files from `morningApp/src/app/` into your generated project's `src/app/` folder:
   - `app.component.html`
   - `app.component.ts`

   *(If using Angular 17+ standalone components, ensure `standalone: true` is kept or update `app.html`/`app.ts` accordingly.)*

5. Run the development server:
   ```bash
   cd morningApp
   ng serve --open
   ```
   Browser opens at `http://localhost:4200/` displaying **Good Morning**.
