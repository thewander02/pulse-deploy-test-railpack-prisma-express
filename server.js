import express from 'express';

const app = express();
const port = Number(process.env.PORT || 3000);

app.get('/healthz', (_request, response) => {
	response.json({
		ok: true,
		fixture: 'railpack-prisma-express',
		hasDatabaseUrl: Boolean(process.env.DATABASE_URL)
	});
});

app.get('/', (_request, response) => {
	response.send('railpack-prisma-express');
});

app.listen(port, '0.0.0.0', () => {
	console.log(`railpack-prisma-express listening on ${port}`);
});
