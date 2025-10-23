CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "btree_gin";

-- Add comments for extensions
COMMENT ON EXTENSION "uuid-ossp" IS 'UUID generation functions for unique identifiers';
COMMENT ON EXTENSION "pg_trgm" IS 'Trigram matching for text search optimization';
COMMENT ON EXTENSION "btree_gin" IS 'B-tree GIN operator classes for better indexing';
