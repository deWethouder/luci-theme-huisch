# luci-theme-huisch

A Dutch-language theme for OpenWrt LuCI. It adds a compact navigation rail, menu search, light and dark modes, and centered dialogs. Hover over a navigation icon to highlight its matching menu section.

The optional UOW overview appears when LuCI exposes the UOW menu entry. The theme works independently of the UOW service. No controller credentials or network configuration are required.

## Installation

Designed for LuCI on OpenWrt 25.12 with the Bootstrap ucode templates and a modern browser. This is a manual installer. Keep an SSH session open for recovery. Start with the default Bootstrap theme and no pending LuCI changes.

Copy `huisch.css`, `huisch.js` and `install.sh` from the same revision into a new directory on the router. Review the files and run the following there as root.

```sh
sh install.sh
```

The installer copies the installed Bootstrap templates into a separate theme directory, links the existing Bootstrap assets, registers Huisch and selects it. Refresh LuCI after installation. Existing Huisch directories block reinstallation.

## Restore Bootstrap

With no other pending LuCI changes, run the following over SSH.

```sh
uci set luci.main.mediaurlbase=/luci-static/bootstrap
uci -q delete luci.themes.Huisch
uci commit luci
rm -f /tmp/luci-indexcache.*
```

Verify that Bootstrap loads before removing the two theme directories created by the installer. Remove only the Huisch directories under `/www/luci-static/` and `/usr/share/ucode/luci/template/themes/`. Repeat installation after a LuCI upgrade if its templates have changed.
