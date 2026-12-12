import { useEffect, useState } from 'react';
import { ArrowUpRight, Disc3, Gamepad2, Trophy } from 'lucide-react';
import { PERSONAL } from '../data/portfolio';
import { Reveal } from './Reveal';

interface ChessStats {
  rapid?: number;
  blitz?: number;
  bullet?: number;
}

interface SpotifyData {
  configured: boolean;
  isPlaying: boolean;
  title?: string;
  artist?: string;
  albumImageUrl?: string;
  songUrl?: string;
}

export function PersonalSection() {
  const [chess, setChess] = useState<ChessStats | null>(null);
  const [spotify, setSpotify] = useState<SpotifyData | null>(null);

  // Opportunistic live Chess.com rating lookup (public API, fails silently if blocked)
  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.chess.com/pub/player/${PERSONAL.chessHandle}/stats`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || typeof data !== 'object') return;
        const rapid = data.chess_rapid?.last?.rating;
        const blitz = data.chess_blitz?.last?.rating;
        const bullet = data.chess_bullet?.last?.rating;
        if (rapid || blitz || bullet) {
          setChess({ rapid, blitz, bullet });
        }
      })
      .catch(() => {
        // Silent fallback when Chess.com API is unavailable or rate-limited
      });
    return () => controller.abort();
  }, []);

  // Live Spotify Now Playing via Cloudflare Pages Function (/api/spotify)
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/spotify', { signal: controller.signal })
      .then((res) => {
        const type = res.headers.get('content-type') ?? '';
        if (!res.ok || !type.includes('application/json')) return null;
        return res.json();
      })
      .then((data: SpotifyData | null) => {
        if (data?.configured && data.title) {
          setSpotify(data);
        }
      })
      .catch(() => {
        // Graceful static fallback to Spotify profile link
      });
    return () => controller.abort();
  }, []);

  return (
    <section id="beyond" className="border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Off the clock</p>
              <h2 className="mt-1.5 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                Beyond the keyboard.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
              When I&rsquo;m not shipping code — court sports in Valencia, competitive games, and a
              steady Spotify rotation.
            </p>
          </div>
        </Reveal>

        {/* 3-Column Swiss Monograph Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* 01 · Sports */}
          <Reveal delay={0} className="flex">
            <div className="flex w-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
              <div>
                <div className="mb-4 flex items-center justify-between font-mono-tech text-[11px]">
                  <span className="text-[var(--accent)]">01 · Sports</span>
                  <Trophy className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
                  On the court &amp; pitch
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                  {PERSONAL.sportsNote}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {PERSONAL.sports.map((sport) => (
                    <span
                      key={sport}
                      className="font-mono-tech rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--ink)]"
                    >
                      {sport}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5 text-xs">
                <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">Clubs</span>
                <span className="font-medium text-[var(--ink)]">
                  {PERSONAL.clubs.join(' · ')}
                </span>
              </div>
            </div>
          </Reveal>

          {/* 02 · Games & Strategy */}
          <Reveal delay={0.05} className="flex">
            <div className="flex w-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
              <div>
                <div className="mb-4 flex items-center justify-between font-mono-tech text-[11px]">
                  <span className="text-[var(--accent)]">02 · Games</span>
                  <Gamepad2 className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
                  Chess, pool &amp; console
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                  {PERSONAL.gamesNote}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {PERSONAL.games.map((game) => (
                    <span
                      key={game}
                      className="font-mono-tech rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--ink)]"
                    >
                      {game}
                    </span>
                  ))}
                </div>
              </div>

              {/* Chess.com Link + Live Rating Strip */}
              <a
                href={PERSONAL.chessUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-arrow-shift group mt-6 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5 text-xs"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    Chess.com
                  </span>
                  <span className="truncate font-medium text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {PERSONAL.chessHandle}
                  </span>
                  {chess && (chess.rapid || chess.blitz) && (
                    <span className="font-mono-tech rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--ink-secondary)]">
                      {chess.rapid ? `${chess.rapid} Rapid` : `${chess.blitz} Blitz`}
                    </span>
                  )}
                </div>
                <ArrowUpRight className="arrow-icon h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)]" />
              </a>
            </div>
          </Reveal>

          {/* 03 · Listening / Spotify */}
          <Reveal delay={0.1} className="flex">
            <div className="group/spotify flex w-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
              <div>
                <div className="mb-4 flex items-center justify-between font-mono-tech text-[11px]">
                  <span className="text-[var(--accent)]">03 · Listening</span>
                  <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                    <span
                      className={`eq-bar h-full w-[2.5px] rounded-full bg-[var(--ink-muted)] ${
                        spotify?.isPlaying ? 'eq-playing bg-[var(--accent)]' : 'eq-idle'
                      }`}
                    />
                    <span
                      className={`eq-bar eq-bar-2 h-full w-[2.5px] rounded-full bg-[var(--ink-muted)] ${
                        spotify?.isPlaying ? 'eq-playing bg-[var(--accent)]' : 'eq-idle'
                      }`}
                    />
                    <span
                      className={`eq-bar eq-bar-3 h-full w-[2.5px] rounded-full bg-[var(--ink-muted)] ${
                        spotify?.isPlaying ? 'eq-playing bg-[var(--accent)]' : 'eq-idle'
                      }`}
                    />
                  </div>
                </div>

                {spotify?.title ? (
                  <>
                    <p className="font-mono-tech text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                      {spotify.isPlaying ? 'Now playing' : 'Recently played'}
                    </p>
                    <a
                      href={spotify.songUrl ?? PERSONAL.spotifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2.5 flex items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 transition-colors hover:border-[var(--border-strong)]"
                    >
                      {spotify.albumImageUrl ? (
                        <img
                          src={spotify.albumImageUrl}
                          alt={spotify.title}
                          className="h-11 w-11 shrink-0 rounded object-cover"
                        />
                      ) : (
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-[var(--bg-subtle)] text-[var(--ink-muted)]">
                          <Disc3 className="h-5 w-5" />
                        </span>
                      )}
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[var(--ink)]">
                          {spotify.title}
                        </div>
                        <div className="truncate text-xs text-[var(--ink-secondary)]">
                          {spotify.artist}
                        </div>
                      </div>
                    </a>
                  </>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
                      Soundtrack while shipping
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                      {PERSONAL.musicNote}
                    </p>
                  </>
                )}
              </div>

              <a
                href={PERSONAL.spotifyUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-arrow-shift group mt-6 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    Spotify
                  </span>
                  <span className="font-medium text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {PERSONAL.spotifyHandle}
                  </span>
                </div>
                <ArrowUpRight className="arrow-icon h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)]" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
