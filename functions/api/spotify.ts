interface Env {
  SPOTIFY_CLIENT_ID?: string;
  SPOTIFY_CLIENT_SECRET?: string;
  SPOTIFY_REFRESH_TOKEN?: string;
}

interface SpotifyTrackPayload {
  configured: boolean;
  isPlaying: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
}

const TOKEN_ENDPOINT = 'https://accounts.spotify.com/api/token';
const NOW_PLAYING_ENDPOINT = 'https://api.spotify.com/v1/me/player/currently-playing';
const RECENTLY_PLAYED_ENDPOINT = 'https://api.spotify.com/v1/me/player/recently-played?limit=1';

async function getAccessToken(env: Env): Promise<string | null> {
  if (!env.SPOTIFY_CLIENT_ID || !env.SPOTIFY_CLIENT_SECRET || !env.SPOTIFY_REFRESH_TOKEN) {
    return null;
  }

  const basic = btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`);
  const res = await fetch(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: env.SPOTIFY_REFRESH_TOKEN,
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as { access_token?: string };
  return data.access_token ?? null;
}

function jsonResponse(payload: SpotifyTrackPayload, maxAge = 30): Response {
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': `public, s-maxage=${maxAge}, stale-while-revalidate=60`,
    },
  });
}

/**
 * Cloudflare Pages Function: GET /api/spotify
 * Configure SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, and SPOTIFY_REFRESH_TOKEN
 * as encrypted environment variables in Cloudflare Pages to enable live listening status.
 */
export async function onRequestGet(context: { env: Env }): Promise<Response> {
  try {
    const token = await getAccessToken(context.env);
    if (!token) {
      return jsonResponse({ configured: false, isPlaying: false }, 300);
    }

    const nowRes = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (nowRes.status === 200) {
      const song = (await nowRes.json()) as {
        is_playing?: boolean;
        item?: {
          name: string;
          artists: { name: string }[];
          album: { name: string; images: { url: string }[] };
          external_urls: { spotify: string };
        };
      };

      if (song.item) {
        return jsonResponse({
          configured: true,
          isPlaying: Boolean(song.is_playing),
          title: song.item.name,
          artist: song.item.artists.map((a) => a.name).join(', '),
          album: song.item.album.name,
          albumImageUrl: song.item.album.images[2]?.url ?? song.item.album.images[0]?.url,
          songUrl: song.item.external_urls.spotify,
        });
      }
    }

    // Fallback to most recently played track
    const recentRes = await fetch(RECENTLY_PLAYED_ENDPOINT, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (recentRes.ok) {
      const recent = (await recentRes.json()) as {
        items?: Array<{
          track: {
            name: string;
            artists: { name: string }[];
            album: { name: string; images: { url: string }[] };
            external_urls: { spotify: string };
          };
        }>;
      };
      const lastTrack = recent.items?.[0]?.track;
      if (lastTrack) {
        return jsonResponse({
          configured: true,
          isPlaying: false,
          title: lastTrack.name,
          artist: lastTrack.artists.map((a) => a.name).join(', '),
          album: lastTrack.album.name,
          albumImageUrl: lastTrack.album.images[2]?.url ?? lastTrack.album.images[0]?.url,
          songUrl: lastTrack.external_urls.spotify,
        });
      }
    }

    return jsonResponse({ configured: true, isPlaying: false }, 60);
  } catch {
    return jsonResponse({ configured: false, isPlaying: false }, 60);
  }
}
