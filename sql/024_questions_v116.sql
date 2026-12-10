insert into quiz_questions(id,mode,payload) values
('q279','quiz','{"cat": "clubs", "diff": 2, "answer": "0"}'::jsonb),
('q280','quiz','{"cat": "clubs", "diff": 2, "answer": "0"}'::jsonb)
on conflict (id) do nothing;
