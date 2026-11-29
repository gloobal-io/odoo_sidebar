# Odoo Sidebar

A left navigation sidebar for the Odoo back-end (web client), built with
Odoo's own components and styles.

- Lists the apps; the open app is highlighted. The menus and sub-menus of
  the open app stay in the top bar, as in the native web client.
- Can be collapsed into a rail of app icons (the choice is kept in the
  browser). In the rail, a click on an icon opens the app.
- On small screens it becomes an off-canvas panel, hidden by default and
  opened from the top bar.
- The toggle button replaces the apps menu of the top bar.
- Uses the `menu` service, OWL and the Odoo / Bootstrap SCSS variables only
  (no hard-coded colours), so it follows the light and dark colour schemes.

## Versions

One branch per Odoo version: `20.0`, `19.0`.

## Installation

1. Copy the `gloobal_backend_sidebar` folder into an addons path of your
   Odoo instance.
2. Update the apps list and install **Gloobal Backend Sidebar**
   (`-i gloobal_backend_sidebar`).

The module only depends on `web`. Translations: French.

## Licence

LGPL-3. Author: [Gloobal](https://github.com/gloobal-io).
