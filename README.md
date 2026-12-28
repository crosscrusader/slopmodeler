# slopmodeler

A 3D viewer for four characters: Mocha, Sasha (orange hair), Serie (blue hair) and War Queen (the brawler with the spiked ball). It is a static site: plain HTML, CSS and JavaScript, with no build step.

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
- `js/ui.js`: buttons, the editing and mark up panels, and loading the model
- `js/viewer.js`: the 3D engine (three.js r170, bundled and minified), shading, and live hair and cloth physics
- `models/mocha.glb`, `models/sasha.glb`, `models/serie.glb`, `models/lotus.glb`: the characters and their animations. All but War Queen (`lotus.glb`) have a full base body under the clothes; her thighs and hips were never modeled, so there is a gap when her skirt is hidden. All but Mocha download the first time they are picked. The physics settings are in `js/viewer.js`.
- `models/hair.json`: the extra front and back hair types. It downloads the first time one is picked.
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## Editing

- **Face & hair** steps through front hair, back hair, face shape, brows, eye shape, iris and mouth, and sets the eye color. It is not there for War Queen, whose face is one painted picture on a different head.
- **Objects**, the tab on the right, lists every part of the character. The eye icon shows or hides it.
- **Sculpt** asks for an object first and puts the character in a T-pose. It has Grab, Push, Pull and Smooth brushes, Mirror X (left and right) and Mirror Y (above and below the middle of the object), Undo, Redo and Reset. Hold Ctrl and drag to turn the camera.
- **Download** saves the character as a .glb file with its bones, animations, sculpting, face, hair and eye color. Hidden objects are left out. New hair types follow the head only, because their live physics is not in the file. In Sculpt, one object can also be saved as .obj, in the arms-down pose the model was built in.

These choices are remembered in the visitor's own browser. They do not change the model files, so other visitors do not see them.

In Mark up mode, Save downloads the marks as `mocha-marks.json`, `sasha-marks.json`, `serie-marks.json` or `war-queen-marks.json`.

After changing a file in `css/` or `js/`, raise the `?v=` number on its link in `index.html`, so browsers fetch the new file. For a model, raise the number in `MODELS` in `js/ui.js` too.

## Credits

See `CREDITS.txt`. three.js is used under the MIT license, in `js/THREE-LICENSE.txt`.
