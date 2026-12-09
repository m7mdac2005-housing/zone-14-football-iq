insert into quiz_questions(id,mode,payload) values
('q265','quiz','{"cat": "players", "diff": 2, "answer": "0"}'::jsonb),
('q266','quiz','{"cat": "tournaments", "diff": 3, "answer": "0"}'::jsonb),
('q267','quiz','{"cat": "players", "diff": 3, "answer": "0"}'::jsonb),
('q268','quiz','{"cat": "clubs", "diff": 2, "answer": "0"}'::jsonb),
('q269','quiz','{"cat": "players", "diff": 3, "answer": "0"}'::jsonb),
('q270','quiz','{"cat": "clubs", "diff": 3, "answer": "0"}'::jsonb)
on conflict (id) do nothing;
