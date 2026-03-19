// app/api/auth/callback/route.ts
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    // Extraemos el código temporal de la URL que nos manda Strava
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');

    if (!code) {
        return NextResponse.json({ error: 'No se recibió el código de autorización' }, { status: 400 });
    }

    // Intercambiamos el código por los tokens de acceso
    const res = await fetch('https://www.strava.com/oauth/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            client_id: process.env.STRAVA_CLIENT_ID,
            client_secret: process.env.STRAVA_CLIENT_SECRET,
            code,
            grant_type: 'authorization_code',
        }),
    });

    const data = await res.json();

    // Por ahora, solo imprimimos los tokens en la consola de tu terminal
    console.log('¡Tokens obtenidos con éxito! 🎉', data);

    // Redirigimos a una página de éxito (que podemos crear después)
    return NextResponse.redirect(new URL('/dashboard', request.url));
}