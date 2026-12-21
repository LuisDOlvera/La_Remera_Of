# La Remera

Sitio, catálogo y panel de administración. Next.js, TypeScript, Tailwind CSS y Supabase.

## Empezar

Requiere Node 24.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre http://localhost:3000.

## Comandos

| Comando            | Uso                                                                                          |
| ------------------ | -------------------------------------------------------------------------------------------- |
| `npm run dev`      | Servidor de desarrollo                                                                       |
| `npm run check`    | Formato, lint, tipos y pruebas unitarias                                                     |
| `npm run build`    | Compilar para producción                                                                     |
| `npm run test:e2e` | Pruebas en navegador, después de compilar. La primera vez: `npx playwright install chromium` |
| `npm run format`   | Dar formato al código                                                                        |
