"""Build a static copy of the site (out/) for GitHub Pages.

Static export does not support Next's caching features, so they are switched off for this build only;
every touched source file is restored afterwards. Run: python scripts/export_pages.py
"""
import pathlib, shutil, subprocess, sys

edits = {
    "next.config.ts": [("  cacheComponents: true,\n", '  output: "export",\n  trailingSlash: true,\n'),
                       ("  partialPrefetching: true,\n", ""),
                       ("    qualities: [75, 85],\n", "    unoptimized: true,\n")],
    "src/services/retreat.service.ts": [('import { cacheLife } from "next/cache";\n', ""),
                                        ('  "use cache";\n', ""), ('  cacheLife("days");\n', "")],
    "src/app/[slug]/page.tsx": [("export const instant = false;\n", "")],
}
original = {f: pathlib.Path(f).read_bytes() for f in edits}
try:
    for f, pairs in edits.items():
        text = original[f].decode("utf-8").replace("\r\n", "\n")
        for old, new in pairs:
            assert old in text, (f, old)
            text = text.replace(old, new)
        pathlib.Path(f).write_bytes(text.encode("utf-8"))
    shutil.rmtree("out", ignore_errors=True)
    code = subprocess.run("npx next build", shell=True).returncode
    if code == 0:
        pathlib.Path("out/.nojekyll").write_text("")  # Pages must serve the _next folder
finally:
    for f, data in original.items():
        pathlib.Path(f).write_bytes(data)
sys.exit(code)
