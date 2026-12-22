# Rubies Display

Rubies Display font files for web use.

## Files

- `fonts/RubiesDisplay.ttf` — primary font file used by the Rubies app.
- `fonts/static/` — static Light, Regular, Medium, SemiBold, and Bold variants.

## Web usage

For the single primary font file:

```css
@font-face {
  font-family: "Rubies Display";
  src: url("https://cdn.jsdelivr.net/gh/seunfig/rubies-display-font@main/fonts/RubiesDisplay.ttf") format("truetype");
  font-style: normal;
  font-weight: 400;
  font-display: swap;
}
```

To use the static weight files, register one face per weight. For example:

```css
@font-face {
  font-family: "Rubies Display";
  src: url("https://cdn.jsdelivr.net/gh/seunfig/rubies-display-font@main/fonts/static/RubiesDisplay-Regular.ttf") format("truetype");
  font-style: normal;
  font-weight: 400;
  font-display: swap;
}

@font-face {
  font-family: "Rubies Display";
  src: url("https://cdn.jsdelivr.net/gh/seunfig/rubies-display-font@main/fonts/static/RubiesDisplay-Bold.ttf") format("truetype");
  font-style: normal;
  font-weight: 700;
  font-display: swap;
}
```

## License

Rubies Display is licensed under the SIL Open Font License 1.1. See [OFL.txt](./OFL.txt).
