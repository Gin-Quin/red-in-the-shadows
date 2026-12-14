-- Fiche d’un média dans la médiathèque : étiquettes (tableau JSON de chaînes),
-- favori et notes du MJ. `sound` range un fichier audio parmi les sons
-- (bruitages, ambiances) plutôt que parmi les musiques.
alter table "asset" add column "tags" text not null default '[]';
alter table "asset" add column "favorite" integer not null default 0;
alter table "asset" add column "notes" text not null default '';
alter table "asset" add column "sound" integer not null default 0;
-- Les ambiances importées depuis une scène deviennent des sons.
update "asset" set "sound" = 1 where "type" like 'audio/%' and "folder" = 'Ambiances';
