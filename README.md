PoC for a multi-case-type system, utilising dynamic forms. To get started:

* install latest LTS Node
* install Docker
* `npm i`
* `docker compose up` (to start a database)
* copy `packages/database/.env.example` to `.env`
* copy `apps/c-bos/.env.example` to `.env`
* Get the `AUTH_*` env vars from a dev and add to the c-bos .env
* run `npm run db-migrate-dev` to setup the database
* run `apps/c-bos>npm run dev` to start the app