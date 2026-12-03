from pathlib import Path
p=Path('Development/ace-of-spades.js');s=p.read_text().replace(":'?'):'A'", ":'JOKER'):'A'");p.write_text(s)
p=Path('Development/ace-card-art.js');s=p.read_text().replace("ctx.font='bold 29px Georgia';", "ctx.font=`bold ${rank.length>2?16:29}px Georgia`;");p.write_text(s)
