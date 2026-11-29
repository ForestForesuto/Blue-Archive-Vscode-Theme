export const palette = [
    "#292F61",
    "#6D7CCE",
    "#4B5296",
    "#30378D",
    "#2C3174",
    "#171B36",
    "#21254D",
    "#3E41AD",
    "#C3BDE8",
    "#5662CD",
    "#999CDA",
    "#606292",
    "#E4D6F3",
    "#A2919B",
    "#974CA5",
];

export function formatHex(value) {
    if (!/^#[0-9A-F]{6}$/i.test(value)) {
        throw new TypeError("Expected a six-digit hex color");
    }

    return value.toUpperCase();
}
