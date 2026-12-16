# Changelog

[//]: <> (
Types of changes
    Added for new Addeds.
    Changed for changes in existing functionality.
    Deprecated for soon-to-be removed Addeds.
    Removed for now removed Addeds.
    Fixed for any bug fixes.
    Security in case of vulnerabilities.
)

## [1.4.0](https://github.com/pdir/klaro-consent-manager/tree/1.4.0) – 2026-12-16

- [Added] Support for modern page layouts (Contao 5.6+): Klaro is added via the `LayoutEvent`, because modern layouts do not trigger the `generatePage` hook
- [Fixed] Klaro scripts are loaded with absolute paths, so they also work on subpages without a `<base>` tag
- [Fixed] The root page and the language are taken from the current page instead of the URL
- [Fixed] `fe.js` runs in its own scope, so its variables no longer collide with other scripts (e.g. "Identifier 'm' has already been declared")

## [1.3.3](https://github.com/pdir/klaro-consent-manager/tree/1.3.3) – 2026-05-06

- [Fixed] Reverted a change that caused a type error in `GeneratePageHook`

## [1.3.2](https://github.com/pdir/klaro-consent-manager/tree/1.3.2) – 2026-04-27

- [Fixed] Type error in GeneratePageHook
- [Fixed] Endless loop during database update caused by missing field lengths in tl_klaro_translation (length set to 255).
- [Fixed] Backend form layout (DCA) adjustments – column widths updated from w25 to w50 for better display in newer Contao versions.

## [1.3.1](https://github.com/pdir/klaro-consent-manager/tree/1.3.1) – 2024-01-12

- [Fixed] Fix translations

## [1.3.0](https://github.com/pdir/klaro-consent-manager/tree/1.3.0) – 2024-01-12

- [Added] Add dca fields for the translations

## [1.2.0](https://github.com/pdir/klaro-consent-manager/tree/1.2.0) – 2023-10-11

- [Added] event handler `onAccept`, `onInit`, `onDecline` and `vars`

## [1.1.5](https://github.com/pdir/klaro-consent-manager/tree/1.1.5) – 2023-06-12

- [Fixed] missing title translation

## [1.1.4](https://github.com/pdir/klaro-consent-manager/tree/1.1.4) – 2023-05-02

- [Fixed] remove duplicate brace

## [1.1.3](https://github.com/pdir/klaro-consent-manager/tree/1.1.3) – 2023-03-16

- [Changed] link color and button background color
- [Added] twig templates for Contao 5 content elements

## [1.1.2](https://github.com/pdir/klaro-consent-manager/tree/1.1.2) – 2023-03-07

- [Fixed] Some minor bugs in the listing of translations fixed.
- [Fixed] Contao custom content elements are now handled correctly by Klaro.
  [Changed] The contextual consent event and the watcher update event have been improved.

## [1.1.1](https://github.com/pdir/klaro-consent-manager/tree/1.1.1) – 2023-02-20

- [Fixed] Rename google maps template

## [1.1.0](https://github.com/pdir/klaro-consent-manager/tree/1.1.0) – 2023-02-19

- [Added] More elements can be added to a Klaro service (html, list, table, code, image, youtube, vimeo, download, downloads, form) [#1](https://github.com/pdir/klaro-consent-manager/issues/1)
- [Added] Add 2 migrations for old translations fields
- [Added] Add support for [H+H Google Maps Bundle](https://github.com/heimrichhannot/contao-google-maps-bundle)
- [Changed] Add missing translations feature for services
- [Fixed] Fix be_tinyMCEmulti template in Contao 4.9

## [1.0.3](https://github.com/pdir/klaro-consent-manager/tree/1.0.3) – 2022-10-13

- [Fixed] Allow language codes with minus sign like de-CH in Contao 4.9 (ISO-639-1)

## [1.0.2](https://github.com/pdir/klaro-consent-manager/tree/1.0.2) – 2022-09-14

- [Fixed] service option bug

## [1.0.1](https://github.com/pdir/klaro-consent-manager/tree/1.0.1) – 2022-09-08

- [Added] Ready for Contao 5
- [Changed] Error handling improved. In case of a misconfiguration the frontend is no longer affected.
- [Changed] Misconfiguration is logged so that the editor/admin is made aware of the errors.

## [1.0.0](https://github.com/pdir/klaro-consent-manager/tree/1.0.0) – 2022-05-18

- [Added] first release
