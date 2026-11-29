// JavaScript syntax preview
import { formatHex, palette } from "./theme-utils.js";

const themeName = "Hennnachoco Blue Archive (Dark)";
const isEnabled = true;
const version = 1.0;

class ThemePreview {
    #active = false;

    constructor(name, colors = palette) {
        this.name = name;
        this.colors = colors;
    }

    start() {
        this.#active = true;
        console.info(`Previewing ${this.name} v${version}`);
        return this.colors.map((color) => formatHex(color));
    }

    get active() {
        return this.#active;
    }
}

const preview = new ThemePreview(themeName);
const formattedColors = preview.start();

export { preview, formattedColors, isEnabled };
