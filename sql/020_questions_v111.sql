insert into quiz_questions(id,mode,payload) values
('q259','quiz','{"cat": "players", "diff": 2, "answer": "0"}'::jsonb),
('q260','quiz','{"cat": "tournaments", "diff": 3, "answer": "0"}'::jsonb),
('q261','quiz','{"cat": "players", "diff": 2, "answer": "0"}'::jsonb),
('q262','quiz','{"cat": "players", "diff": 2, "answer": "0"}'::jsonb),
('q263','quiz','{"cat": "players", "diff": 3, "answer": "0"}'::jsonb),
('q264','quiz','{"cat": "clubs", "diff": 2, "answer": "0"}'::jsonb)
on conflict (id) do nothing;
