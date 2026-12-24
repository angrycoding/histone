# Histone syntax highlighting for VS Code

Highlights [Histone](https://github.com/angrycoding/histone) templates (`.tpl` and `.histone` files) together with HTML, CSS and JavaScript around them.

Copy this folder into the extensions folder of VS Code and restart the editor:

```bash
cp -r editors/vscode ~/.vscode/extensions/angrycoding.histone-syntax-1.0.0
```

If `.tpl` files are opened as another language, add this to the settings:

```json
"files.associations": { "*.tpl": "histone" }
```
