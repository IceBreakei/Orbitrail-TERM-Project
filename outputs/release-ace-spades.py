from pathlib import Path
p=Path('Development/release-version.json');p.write_text(p.read_text().replace('2.23.1','2.24.0'))
p=Path('project.html');p.write_text(p.read_text(encoding='utf-8').replace('Alpha 2.23.1','Alpha 2.24.0'),encoding='utf-8')
