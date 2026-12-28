#!/bin/sh
set -eu
cd "$(dirname "$0")"
test -r huisch.js && test -r huisch.css || exit 1
test "$(uci get luci.main.mediaurlbase)" = /luci-static/bootstrap
test -z "$(uci changes luci)"
w=/www/luci-static/huisch
d=/usr/share/ucode/luci/template/themes
test ! -e "$w" && test ! -e "$d/huisch" || exit 1
grep -q '</head>' "$d/bootstrap/header.ut"
grep -q 'id="topmenu"' "$d/bootstrap/header.ut"
mkdir -m755 "$w" "$d/huisch"
cp "$d/bootstrap/"*.ut "$d/huisch/"
sed -i '/<\/head>/i\        <link rel="stylesheet" href="{{ media }}/huisch.css?v=9">\n        <script defer src="{{ media }}/huisch.js?v=9"></script>' "$d/huisch/header.ut"
for f in cascade.css mobile.css logo.svg logo_48.png; do ln -s "../bootstrap/$f" "$w/$f"; done
cp huisch.css huisch.js "$w/"
chmod 644 "$w"/huisch.* "$d/huisch/"*.ut
uci set luci.themes.Huisch=/luci-static/huisch
uci set luci.main.mediaurlbase=/luci-static/huisch
uci commit luci
rm -f /tmp/luci-indexcache.*
uci get luci.main.mediaurlbase
