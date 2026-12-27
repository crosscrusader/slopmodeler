# slopmodeler

A 3D viewer for the Mocha character. It is a static site: plain HTML, CSS and JavaScript, with no build step.

## Publish on GitHub Pages

1. Commit and push these files.
2. In the repository on GitHub, open Settings > Pages.
3. Under "Build and deployment", choose "Deploy from a branch", then the `main` branch and the `/ (root)` folder.

The site appears at `https://<your username>.github.io/<repository name>/` after a minute or two.

## Run it on your computer

Opening `index.html` by double-clicking shows no model, because browsers do not let a page load files that way. Start a small web server in this folder instead:

```
python -m http.server 8000
```

Then open http://localhost:8000. The Live Server extension for VS Code also works.

## Files

- `index.html`: the page and its controls
- `css/style.css`: the look of the page
- `js/ui.js`: buttons, mark up mode, and loading the model
- `js/viewer.js`: the 3D engine (three.js r170, bundled and minified), shading, and live hair and cloth physics
- `models/mocha.glb`: the character and its animations. The physics settings in `js/viewer.js` belong to this model.
- `.nojekyll`: tells GitHub Pages to serve the files as they are

In Mark up mode, Save downloads the marks as `mocha-marks.json`.

## Credits

See `CREDITS.txt`. three.js is used under the MIT license, in `js/THREE-LICENSE.txt`.
