from pathlib import Path
p=Path('Development/skill-pattern-recognition.js');s=p.read_text(encoding='utf-8').replace('if(!top.length||!stem.length||!left.length||!right.length)return false;', 'if(!top.length||!stem.length||!left.length||!right.length||top.some(q=>Math.abs(q.x-100)>35))return false;');p.write_text(s,encoding='utf-8')
