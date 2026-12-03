from pathlib import Path
p=Path('Development/skill-pattern-recognition.js');s=p.read_text(encoding='utf-8').replace('costs[i][j]>.68&&assign','costs[i][j]>.60&&assign');p.write_text(s,encoding='utf-8')
p=Path('Development/tests/skill-drawing-safety.test.cjs');s=p.read_text().replace('for(const entry of catalog){','for(const entry of catalog.filter(entry=>!process.env.ONLY_SKILL||entry.skillId===process.env.ONLY_SKILL)){').replace('canonical/rough mouse patterns across ${catalog.length} skills','canonical/rough mouse patterns against ${catalog.length} skills');p.write_text(s)
