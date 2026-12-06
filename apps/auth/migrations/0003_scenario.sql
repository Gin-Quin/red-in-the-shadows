-- Scénarios préparés par un compte. `content` : scénario encodé en Codec
-- (packages/game/src/scenario.ts) ; `title` en est une copie pour la liste.
create table "scenario" ("id" text not null primary key, "ownerId" text not null references "user" ("id") on delete cascade, "title" text not null, "content" blob not null, "createdAt" integer not null, "updatedAt" integer not null);

create index "scenario_ownerId_idx" on "scenario" ("ownerId");
