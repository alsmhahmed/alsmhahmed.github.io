# alsmhahmed.github.io

Personal website and labs of Alsmh Ahmed, served by GitHub Pages at https://alsmhahmed.github.io

Plain HTML, CSS and JavaScript. No framework and no build step.

## Structure

```
index.html              Home page (CV)
labs/index.html         Labs list
labs/labs.js            The list of labs (one entry per lab)
labs/decide-for-me/     Decide For Me codelab
assets/site.css         Shared styles
assets/site.js          Light/Dark toggle, mobile menu
assets/profile.jpg      Profile photo
assets/events/          Event photos
```

## Add a new lab

1. Add a folder `labs/<name>/` with its `index.html` and images.
2. Add one entry at the top of the array in `labs/labs.js`.

## Add an event photo

Upload a JPG to `assets/events/` with the file name the home page expects
(for example `devfest-cairo-2026.jpg`). Until a photo exists, the card shows its designed placeholder.
