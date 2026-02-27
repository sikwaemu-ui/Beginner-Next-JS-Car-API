# Next.js Cars API with MongoDB (Beginner Guide)

This project shows how to build and test a simple REST API in Next.js using MongoDB as the database.

You will learn how to:
- Connect Next.js to MongoDB
- Create a Mongoose model
- Build API routes (`GET`, `POST`, `PATCH`, `PUT`, `DELETE`)
- Test endpoints with Thunder Client

## 1) Prerequisites

Install these first:
- Node.js 18+ (Node.js 20 recommended)
- npm
- A MongoDB Atlas account (or local MongoDB)
- VS Code + Thunder Client extension (recommended)

## 2) Clone and install dependencies

```bash
git clone <your-repo-url>
cd external-api-101
npm install
```

## 3) Set up MongoDB

If you are using MongoDB Atlas:

1. Create a cluster.
2. Create a database user.
3. Add your current IP in `Network Access`.
4. Copy your connection string.

Example connection string format:

```txt
mongodb+srv://<username>:<password>@<cluster-url>/<db-name>?retryWrites=true&w=majority
```

## 4) Add environment variables

Create a file named `.env` in the project root:

```env
MONGODB_URI=your_mongodb_connection_string_here
```

Important:
- Never commit real usernames/passwords to Git.
- If credentials were exposed before, rotate them in MongoDB Atlas.

## 5) Run the app

```bash
npm run dev
```

Open:
- App: `http://localhost:3000`
- API base: `http://localhost:3000/api/cars`

## 6) API endpoints

Base route:
- `/api/cars`

ID route:
- `/api/cars/:id`

Supported methods:
- `GET /api/cars` -> list all cars
- `POST /api/cars` -> create a car
- `GET /api/cars/:id` -> get one car
- `PATCH /api/cars/:id` -> partial update
- `PUT /api/cars/:id` -> full update
- `DELETE /api/cars/:id` -> delete a car

## 7) Example JSON payload (create/update)

```json
{
  "make": "Toyota",
  "model": "Camry",
  "year": 2020,
  "price": 28000,
  "mileage": 35000,
  "fuelType": "Petrol",
  "transmission": "Automatic",
  "color": "Black",
  "inStock": true,
  "features": ["Bluetooth", "Backup Camera"]
}
```

## 8) How to test with Thunder Client

1. Open Thunder Client in VS Code.
2. Create a `POST` request to `http://localhost:3000/api/cars`.
3. Add header: `Content-Type: application/json`.
4. Paste the sample JSON and send.
5. Copy the returned `_id`.
6. Test other routes:
- `GET /api/cars`
- `GET /api/cars/<copied_id>`
- `PATCH /api/cars/<copied_id>` with body like:
```json
{ "price": 27000 }
```
- `PUT /api/cars/<copied_id>` with full payload
- `DELETE /api/cars/<copied_id>`

Current project behavior note:
- For `DELETE`, send `{}` as body if your request fails with `Unexpected end of JSON input`.

## 9) Common beginner issues

- `MONGODB_URI` not set -> app cannot connect to DB.
- Atlas IP not whitelisted -> connection timeout or auth/network error.
- Invalid ObjectId in URL -> update/read/delete fails.
- Missing required fields -> create/update validation errors.

## 10) Useful scripts

```bash
npm run dev
npm run lint
npm run build
npm start
```

## 11) Project structure

```txt
app/
  api/
    cars/
      route.ts          # GET all, POST create
      [id]/
        route.ts        # GET one, PATCH, PUT, DELETE
lib/
  mongodb.ts            # DB connection helper
models/
  Car.ts                # Mongoose schema/model
```

## 12) Next steps

- Add request validation with Zod.
- Add better error handling and consistent status codes.
- Add integration tests for all API endpoints.
