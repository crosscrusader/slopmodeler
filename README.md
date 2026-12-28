# slopmodeler

A 3D viewer for two characters, Mocha and Serie. It is a static site: plain HTML, CSS and JavaScript, with no build step.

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
- `js/ui.js`: buttons, style, objects, sculpt and mark up panels, and loading the model
- `js/viewer.js`: the 3D engine (three.js r170, bundled and minified), shading, and live hair and cloth physics
- `models/mocha.glb`, `models/serie.glb`: the characters and their animations. Serie downloads the first time it is picked. The physics settings for both are in `js/viewer.js`.
- `models/hair.json`: the extra front and back hair types. It downloads the first time one is picked.
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## Style, Objects and Sculpt

- **Style** changes the front hair, back hair, eye shape and iris.
- **Objects** shows or hides each part of the character.
- **Sculpt** asks for an object first, then has Grab, Push, Pull and Smooth brushes, with Mirror, Undo, Redo and Reset. Save OBJ downloads the sculpted object for Blender.

Styles and sculpting are remembered in the visitor's own browser. They do not change the model files, so other visitors do not see them.

In Mark up mode, Save downloads the marks as `mocha-marks.json` or `serie-marks.json`.

After changing a file in `css/` or `js/`, raise the `?v=` number on its link in `index.html`, so browsers fetch the new file. For a model, raise the number in `MODELS` in `js/ui.js` too.

## Credits

See `CREDITS.txt`. three.js is used under the MIT license, in `js/THREE-LICENSE.txt`.
