ALTER TABLE "Video"
ALTER COLUMN "originalSize" TYPE INTEGER USING "originalSize"::integer,
ALTER COLUMN "compressedSize" TYPE INTEGER USING "compressedSize"::integer,
ALTER COLUMN "duration" TYPE DOUBLE PRECISION USING "duration"::double precision;
