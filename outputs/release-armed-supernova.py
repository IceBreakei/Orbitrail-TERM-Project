from pathlib import Path
p=Path('Development/release-version.json');p.write_text(p.read_text().replace('2.21.0','2.22.0'))
p=Path('project.html');p.write_text(p.read_text(encoding='utf-8').replace('Alpha 2.21.0','Alpha 2.22.0'),encoding='utf-8')
