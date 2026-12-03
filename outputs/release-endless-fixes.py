from pathlib import Path
p=Path('Development/exp-drops.js');s=p.read_text(encoding='utf-8');s=s.replace('point=safeDropLanding(intended.x,intended.y)||safeDropLanding(player.x,player.y);', 'point=(isLandingClear(intended.x,intended.y,lootLandingRadius)?intended:Math.hypot(intended.x-player.x,intended.y-player.y)<=2048?safeDropLanding(intended.x,intended.y):null)||safeDropLanding(player.x,player.y);');p.write_text(s,encoding='utf-8')
p=Path('Development/release-version.json');p.write_text(p.read_text().replace('2.24.0','2.24.1'))
p=Path('project.html');p.write_text(p.read_text(encoding='utf-8').replace('Alpha 2.24.0','Alpha 2.24.1'),encoding='utf-8')
