import express from 'express';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
const at = p => fileURLToPath(new URL(p, import.meta.url));
const app = await createApp(process.env.DATABASE_URL, process.env.ADMIN_PASSWORD);
app.use(express.static(at('../../frontend/dist')));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`ISO-Guía 29110 en http://localhost:${port}`));
