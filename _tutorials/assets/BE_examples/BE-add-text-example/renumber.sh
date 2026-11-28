#!/bin/bash
# Adds example 03 (Change text) and renumbers the old examples 03-09 to 04-10.
# Run once, from the root of the website (the folder that contains "tutorials"):
#   bash renumber.sh
set -e

HERE="$(cd "$(dirname "$0")" && pwd)"
A="tutorials/assets"
C="$A/BE_examples/code"

if [ ! -d "$C" ]; then
  echo "Can't find $C. Run this from the root of the website."; exit 1
fi
if [ -d "$C/10-music-video" ] || [ -d "$C/03-change-text" ]; then
  echo "Looks like the renumbering was already done. Nothing changed."; exit 1
fi

# 1. Rename code folders and thumbnails, from the highest number down
for n in 09 08 07 06 05 04 03; do
  m=$(printf %02d $((10#$n + 1)))
  for d in "$C"/$n-*; do
    [ -e "$d" ] || continue
    mv "$d" "$C/$m-${d#$C/$n-}"
    echo "renamed $d -> $C/$m-${d#$C/$n-}"
  done
  for f in "$A"/BE_$n-*; do
    [ -e "$f" ] || continue
    mv "$f" "$A/BE_$m-${f#$A/BE_$n-}"
    echo "renamed $f -> $A/BE_$m-${f#$A/BE_$n-}"
  done
done

# 2. Copy in the new page, example 03, thumbnail, manifests, icons, test page, README
cp -R "$HERE/patch/tutorials/." tutorials/
echo "copied new files"

# 3. Update the "see example 04" comments (your other code is left as it is)
perl -pi -e 's/\(see example 04\)/(see example 05)/' \
  "$C/06-change-videos/content.js" "$C/09-instagram-alt-text/content.js"

# 4. Rebuild all download zips
mkdir -p "$A/BE_examples/download"
rm -f "$A/BE_examples/download/"*.zip
cd "$C"
for d in [01]*/; do
  d="${d%/}"
  zip -qr "../download/$d.zip" "$d" -x "*.DS_Store"
done
zip -qr ../download/all-examples.zip . -x "*.DS_Store"
echo "rebuilt zips:"; ls ../download
