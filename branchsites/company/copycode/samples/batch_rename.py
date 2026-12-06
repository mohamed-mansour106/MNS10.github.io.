#!/usr/bin/env python3
"""Batch rename files in a folder: add a prefix and number them. Dry run by default.
Usage: python batch_rename.py FOLDER PREFIX [--apply]   e.g. python batch_rename.py photos trip_ --apply"""
import sys
from pathlib import Path
def main():
    if len(sys.argv)<3: print(__doc__); return 1
    root=Path(sys.argv[1]); prefix=sys.argv[2]; apply="--apply" in sys.argv
    if not root.is_dir(): print("Not a folder:",root); return 1
    files=sorted(f for f in root.iterdir() if f.is_file() and not f.name.startswith("."))
    for i,f in enumerate(files,1):
        new=root/f"{prefix}{i:03d}{f.suffix.lower()}"
        if new.exists() and new!=f: print("SKIP (exists):",new.name); continue
        print(f"{f.name} -> {new.name}")
        if apply: f.rename(new)
    print(f"\n{len(files)} file(s) {'renamed' if apply else 'would be renamed (dry run, add --apply)'}")
    return 0
if __name__=="__main__": sys.exit(main())
