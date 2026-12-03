# Internet Programming II · Web Development Labs

Hands-on exercises for Dire Dawa University. Each lab builds part of a fictional project proposal tracker. Start with the runnable example, complete the task, and show the expected result.

| Unit | Start here | Practice task |
| --- | --- | --- |
| 1 · Bootstrap | [Responsive proposal cards](01-bootstrap/index.html) | Add a third card. Verify that the cards stack on a phone and fit side by side on a desktop. |
| 2 · jQuery | [Filter the proposal board](02-jquery/index.html) | Add a third status and update the filter options. |
| 3 · AJAX | [Load proposals from JSON](03-ajax/index.html) | Add a record to the JSON file, then change the URL temporarily to verify the error message. |
| 4 · React | [Controlled proposal form](04-react/) | Add a category field and display its value after submission. |
| 5 · Node.js and MongoDB | [Proposals API](05-node-mongodb/) | Add a validated PATCH endpoint and verify its effect with GET. |

## Run the labs

Clone or download this repository. Units 1 and 2 can be opened directly in a browser and load their libraries from a CDN. Serve Unit 3 over HTTP so `fetch` can read the JSON file. From the repository root:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/03-ajax/>. Units 4 and 5 have separate setup instructions in their folders. The [Student Project Tracker Demo](https://github.com/yahyeeee/student-project-tracker-demo) combines the frontend and backend in one application.

Compiled by Yahya A.
