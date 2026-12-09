// STUB fase 2 (multigiocatore) — NON attivo, NON collegato, niente chiavi qui.
// Quando si passa a Supabase (piano gratuito): creare il progetto, eseguire lo schema qui sotto,
// mettere URL e anon key pubblici in config, poi in app.js: useBackend(createSupabaseBackend(cfg)).
// La UI parla solo con l'interfaccia di store.js, quindi non va riscritta.
//
// ----------------------------------------------------------------------------
// SCHEMA SQL PREVISTO (Postgres / Supabase) — non eseguito
// ----------------------------------------------------------------------------
// create table profiles (
//   id uuid primary key references auth.users on delete cascade,
//   nickname text not null check (char_length(nickname) between 2 and 24),
//   avatar text, level int not null default 1, xp int not null default 0,
//   credits int not null default 0, city text,
//   created_at timestamptz not null default now()
// );
// create table missions (
//   id uuid primary key default gen_random_uuid(),
//   owner uuid not null references profiles(id) on delete cascade,
//   assignee uuid references profiles(id),            -- null = missione pubblica nel posto
//   kind text not null check (kind in ('coppia','luogo','sponsor')),
//   title text not null, details text, type text,
//   place_id text, lat double precision, lng double precision,
//   reward_hearts int default 0, reward_credits int default 0,
//   status text not null default 'attiva' check (status in ('attiva','completata','scaduta')),
//   expires_at timestamptz, created_at timestamptz not null default now()
// );
// create table completions (
//   id bigint generated always as identity primary key,
//   mission_id uuid references missions(id) on delete set null,
//   player uuid not null references profiles(id) on delete cascade,
//   place_id text, lat double precision, lng double precision, accuracy_m real,
//   proof_url text, credits int not null default 0,
//   created_at timestamptz not null default now()
// );
// create unique index one_place_per_day on completions (player, place_id, (created_at::date));
// create table presence (
//   player uuid primary key references profiles(id) on delete cascade,
//   lat double precision not null, lng double precision not null, heading real,
//   updated_at timestamptz not null default now()      -- si mostrano solo righe < 2 minuti
// );
// create table sponsored_places (
//   id uuid primary key default gen_random_uuid(),
//   osm_id text, name text not null, category text, lat double precision not null, lng double precision not null,
//   multiplier real not null default 2, offer text,
//   starts_at timestamptz not null, ends_at timestamptz not null,
//   budget_eur numeric(10,2), active boolean not null default false
// );
// -- RLS: abilitata su tutte le tabelle; ognuno legge/scrive solo il proprio profilo, le proprie
// --      completions e la propria riga presence; presence e sponsored_places attivi leggibili da tutti.
// -- I crediti si assegnano solo lato server (funzione RPC complete_place_mission che verifica distanza
// --      e limite giornaliero), mai dal client: altrimenti chiunque si regala crediti.
// ----------------------------------------------------------------------------

export function createSupabaseBackend(/* {url, anonKey} */) {
  const nope = () => { throw new Error('Backend Supabase non ancora attivo (fase 2)'); };
  return {
    name: 'supabase',
    loadState: nope, saveState: nope,
    publishMission: async () => nope(),
    recordCompletion: async () => nope(),
    listSponsored: async () => nope(),     // select * from sponsored_places where active and now() between starts_at and ends_at and lng between ...
    updatePresence: async () => nope(),    // upsert into presence
    subscribePlayers: () => nope()         // supabase.channel('presence').on('postgres_changes', ...)
  };
}
