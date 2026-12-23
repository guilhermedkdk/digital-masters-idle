CREATE TABLE "known_species" (
	"account_id" uuid NOT NULL,
	"species" text NOT NULL,
	CONSTRAINT "known_species_account_id_species_pk" PRIMARY KEY("account_id","species")
);
--> statement-breakpoint
ALTER TABLE "known_species" ADD CONSTRAINT "known_species_account_id_accounts_id_fk" FOREIGN KEY ("account_id") REFERENCES "public"."accounts"("id") ON DELETE cascade ON UPDATE no action;
--> statement-breakpoint
-- What the accounts already show they met: the forms their Digimon came through, the common enemies
-- whose DNA they hold or held (each is the Rookie its line is named after) and the bosses they beat.
-- Gabumon's DNA stays out: it also comes from the glacier's Garurumon.
INSERT INTO "known_species" ("account_id", "species")
  WITH RECURSIVE "came_from" ("species", "former") AS (VALUES
    ('greymon', 'agumon'), ('metalgreymon', 'greymon'), ('garurumon', 'gabumon'),
    ('weregarurumon', 'garurumon'), ('exveemon', 'veemon'), ('stingmon', 'wormmon'),
    ('growlmon', 'guilmon'), ('wargrowlmon', 'growlmon'), ('gargomon', 'terriermon'),
    ('rapidmon', 'gargomon'), ('angemon', 'patamon'), ('magnaangemon', 'angemon'),
    ('gatomon', 'salamon'), ('angewomon', 'gatomon'), ('kabuterimon', 'tentomon'),
    ('megakabuterimon', 'kabuterimon'), ('togemon', 'palmon'), ('lillymon', 'togemon'),
    ('seadramon', 'betamon'), ('megaseadramon', 'seadramon'), ('devimon', 'impmon'),
    ('mephistomon', 'devimon'), ('ogremon', 'goblimon'), ('etemon', 'ogremon'),
    ('golemon', 'gotsumon'), ('gogmamon', 'golemon'), ('icemon', 'gotsumon'),
    ('meteormon', 'icemon'), ('aquilamon', 'hawkmon'), ('garudamon', 'aquilamon'),
    ('strikedramon', 'monodramon'), ('cyberdramon', 'strikedramon'), ('coredramonblue', 'dracomon'),
    ('wingdramon', 'coredramonblue'), ('coredramongreen', 'dracomon'), ('groundramon', 'coredramongreen'),
    ('ikkakumon', 'gomamon'), ('zudomon', 'ikkakumon'), ('gaogamon', 'gaomon'),
    ('machgaogamon', 'gaogamon'), ('garurumonblack', 'gabumonblack'), ('weregarurumonblack', 'garurumonblack'),
    ('paildramon', 'exveemon'), ('paildramon', 'stingmon'), ('silphymon', 'aquilamon'),
    ('silphymon', 'gatomon')
  ), "past" ("account_id", "species") AS (
    SELECT "account_id", "species" FROM "digimon"
    UNION
    SELECT "past"."account_id", "came_from"."former"
    FROM "past" JOIN "came_from" ON "came_from"."species" = "past"."species"
  )
  SELECT "account_id", "species" FROM "past"
  UNION
  SELECT "account_id", "line" FROM "line_data" WHERE "line" IN (
    'tentomon', 'palmon', 'betamon', 'gotsumon', 'hawkmon',
    'monodramon', 'gomamon', 'gaomon', 'gabumonblack'
  )
  UNION
  SELECT "boss_wins"."account_id", "boss"."species" FROM "boss_wins" JOIN (VALUES
    ('forest', 'goblimon'), ('forest', 'impmon'), ('mountain', 'dracomon'),
    ('glacier', 'icemon'), ('glacier', 'garurumon')
  ) AS "boss" ("map", "species") ON "boss"."map" = "boss_wins"."map";
