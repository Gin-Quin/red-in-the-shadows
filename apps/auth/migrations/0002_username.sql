-- Plugin username de Better Auth 1.7.29 : pseudo unique, sans email demandé.
alter table "user" add column "username" text;

alter table "user" add column "displayUsername" text;

create unique index "user_username_uidx" on "user" ("username");
