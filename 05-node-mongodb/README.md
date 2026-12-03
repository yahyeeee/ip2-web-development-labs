# Unit 5 · Node.js and MongoDB

Use Node.js 22 or later and a running local MongoDB service. Run `npm install` in this folder, then `npm start`. The API listens on 127.0.0.1:3000. To use a separate classroom database, copy `.env.example` to `.env` and set its connection string.

```sh
curl -i -X POST http://127.0.0.1:3000/api/proposals \
  -H 'Content-Type: application/json' \
  -d '{"title":"Campus Shuttle Board"}'
curl http://127.0.0.1:3000/api/proposals
```

The POST should return 201. Copy its `_id` into `curl -i -X DELETE http://127.0.0.1:3000/api/proposals/ID` and expect 204. Next, add a PATCH route that validates the title before updating a proposal. Repeat the GET request to verify the change.
