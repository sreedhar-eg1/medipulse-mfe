import { createApp } from "./app/create-app";

const port = Number(process.env["PORT"] ?? 3333);
const app = createApp();

app.listen(port, () => {
  console.log(`[MediPulse API] Listening on port ${port}`);
});
