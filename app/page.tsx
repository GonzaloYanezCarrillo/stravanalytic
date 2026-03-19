// app/page.tsx
export default function Home() {
  const clientId = process.env.STRAVA_CLIENT_ID;
  // Esta es la ruta a la que Strava nos devolverá (la crearemos en el paso 2)
  const redirectUri = 'http://localhost:3000/api/auth/callback';
  // scope 'activity:read_all' es crucial para leer la cadencia y frecuencia cardíaca
  const scope = 'activity:read_all';

  const stravaAuthUrl = `https://www.strava.com/oauth/authorize?client_id=${clientId}&response_type=code&redirect_uri=${redirectUri}&approval_prompt=force&scope=${scope}`;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-900 text-white">
      <h1 className="text-4xl font-bold mb-8">Analista Strava AI</h1>
      <p className="mb-8 text-slate-300">Conecta tu cuenta para analizar tus rutas.</p>

      <a
        href={stravaAuthUrl}
        className="px-6 py-3 bg-orange-500 hover:bg-orange-600 rounded-lg font-semibold transition-colors">
        Conectar con Strava
      </a>
    </main>
  );
}