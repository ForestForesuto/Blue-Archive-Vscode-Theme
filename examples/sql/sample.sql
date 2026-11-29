-- SQL scope preview for Hennnachoco Blue Archive (Dark).

CREATE SCHEMA preview;

CREATE TABLE preview.theme_tokens (
    token_id INTEGER PRIMARY KEY,
    token_name VARCHAR(100) NOT NULL,
    token_value CHAR(7) NOT NULL,
    category VARCHAR(32) NOT NULL
);

INSERT INTO preview.theme_tokens (token_id, token_name, token_value, category)
VALUES
    (1, 'keyword', '#82B1FF', 'syntax'),
    (2, 'string', '#F2A6B8', 'syntax');

SELECT
    token_name,
    token_value,
    COUNT(*) AS usage_count
FROM preview.theme_tokens
WHERE category = 'syntax'
GROUP BY token_name, token_value
ORDER BY token_name;
