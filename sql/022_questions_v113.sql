insert into quiz_questions(id,mode,payload) values
('q271','quiz','{"cat": "players", "diff": 2, "answer": "0"}'::jsonb),
('q272','quiz','{"cat": "players", "diff": 3, "answer": "0"}'::jsonb),
('q273','quiz','{"cat": "tournaments", "diff": 3, "answer": "0"}'::jsonb),
('q274','quiz','{"cat": "clubs", "diff": 2, "answer": "0"}'::jsonb)
on conflict (id) do nothing;
