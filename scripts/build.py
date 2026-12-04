"""Build the offline, self-contained index.html from editable sources."""
import base64
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
shell = (ROOT / 'src/shell.html').read_text(encoding='utf-8')
css = '\n'.join((ROOT / path).read_text(encoding='utf-8') for path in ['assets/styles.css','assets/workflow.css','assets/palette.css'])
data = '\n'.join((ROOT / path).read_text(encoding='utf-8') for path in ['src/blueprint-data.js', 'src/view-data.js'])
app = '\n'.join((ROOT / path).read_text(encoding='utf-8') for path in ['src/workflow-ui.js','src/app.js'])
logo = base64.b64encode((ROOT / 'assets/genesyslabs-logo.png').read_bytes()).decode('ascii')
shell = shell.replace('href="assets/genesyslabs-logo.png"', f'href="data:image/png;base64,{logo}"')
shell = shell.replace('<!-- STYLES -->', '<style>\n' + css + '\n</style>')
shell = shell.replace('<!-- DATA -->', '<script>\n' + data.replace('</script', '<\\/script') + '\n</script>')
shell = shell.replace('<!-- APP -->', '<script>\n' + app.replace('</script', '<\\/script') + '\n</script>')
(ROOT / 'index.html').write_text(shell, encoding='utf-8')
# Keep the reviewed preview URL usable after promoting tonal to the main entry.
alias = '''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GenesysLabs.ai V0.5</title><script>location.replace('index.html'+location.search+location.hash);</script></head><body><p>The tonal edition is now the main app. <a href="index.html">Open GenesysLabs.ai V0.5</a>.</p></body></html>
'''
(ROOT / 'palette.html').write_text(alias, encoding='utf-8')
print('Built tonal index.html and palette.html compatibility link; frozen green editions preserved.')
