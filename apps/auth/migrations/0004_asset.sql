-- Catalogue des médias d’un scénario ; fichiers dans R2 sous
-- `scenarios/<scenarioId>/assets/<id>`. `name` : nom du fichier envoyé.
create table "asset" ("id" text not null primary key, "scenarioId" text not null references "scenario" ("id") on delete cascade, "name" text not null, "type" text not null, "size" integer not null, "createdAt" integer not null);

create index "asset_scenarioId_idx" on "asset" ("scenarioId");
