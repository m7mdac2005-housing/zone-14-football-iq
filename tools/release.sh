#!/bin/bash
# usage: release.sh OLD NEW "msg"
cd /downloads/game2
sed -i "s/?v=$1/?v=$2/g; s/__z14v='$1'/__z14v='$2'/" index.html sw.js
sed -i "s/z14iq-v$1/z14iq-v$2/" sw.js
git add -A
git -c user.name=zone14 -c user.email=m7mdac2005-housing@users.noreply.github.com commit -qm "v$2: $3"
TOKEN="$(cat /home/sandbox/.vault/github-zone-14-push-token-145489/password)"
git push -q "https://m7mdac2005-housing:${TOKEN}@github.com/m7mdac2005-housing/zone-14-football-iq.git" main:main 2>&1 | sed "s/${TOKEN}/***/g" | tail -2
git log --oneline | head -1
