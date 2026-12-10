insert into quiz_questions(id,mode,payload) values
('q275','quiz','{"cat": "rules", "diff": 2, "answer": "0"}'::jsonb),
('q276','quiz','{"cat": "rules", "diff": 3, "answer": "0"}'::jsonb),
('q277','quiz','{"cat": "rules", "diff": 3, "answer": "0"}'::jsonb),
('q278','quiz','{"cat": "rules", "diff": 3, "answer": "0"}'::jsonb)
on conflict (id) do nothing;
