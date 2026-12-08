-- Dossier du média dans la médiathèque (sons), `null` à la racine. Un dossier
-- n’existe qu’à travers les médias qu’il contient.
alter table "asset" add column "folder" text;
