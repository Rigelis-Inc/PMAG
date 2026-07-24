# PMAG Sponsor Assets

Prepared sponsor artwork for the PMAG Day 2026 single-screen webpage.

## Folders

- `source/` contains preserved copies of the supplied artwork.
- `web/` contains tightly cropped, metadata-stripped PNGs for the webpage.
- `preview/` contains the visual QA contact sheet.
- `sponsors.json` maps each sponsor to its confirmed tier and web asset.

## Display rules

- Render every logo on a light card using `object-fit: contain`.
- Preserve each logo's original proportions and colours.
- Do not force identical widths; normalise by visible height within each tier.
- Gold artwork remains static.
- Silver artwork can be duplicated only in the DOM to create a seamless ticker.
- Bronze and Brass sponsors are displayed as names in the final composition.

## Pending confirmations

- Confirm Luex's sponsorship tier.
- Confirm whether the MES artwork should show both MES Equipment Limited and
  MES Chemicals Limited or only MES Equipment Limited.
- Confirm whether the official sponsor name is Rockmer Pharma Ltd, as shown on
  the supplied logo, or Rokmer Pharmacy Ltd, as written in the sponsor list.
- The supplied O. A. & J. artwork is only 200 pixels wide. It is suitable for
  the silver ticker at modest display size, but a higher-resolution source is
  preferred if one becomes available.
