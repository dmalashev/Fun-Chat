# Fun Chat
### Install and Run the Application

To run the application follow these steps:
1. download and run [the server](https://github.com/rolling-scopes-school/fun-chat-server) following [the instruction](https://github.com/rolling-scopes-school/fun-chat-server#install-and-run-the-application)
2. clone this repository
3. switch to the "fun-chat" branch
4. navigate to "fun-chat" folder
5. run `npm i` to install the dependencies
6. create a `.env` file with the following content:
```
VITE_API_BASE_URL=ws://localhost:4000

```
Port 4000 is the default port for the server. If you change the port of the server you should update the value `VITE_API_BASE_URL` accordingly.

7. run `npm run dev`
