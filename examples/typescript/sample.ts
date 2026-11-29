// TypeScript syntax preview
type HexColor = `#${string}`;

interface ThemeToken {
    name: string;
    value: HexColor;
    category: "background" | "foreground" | "accent";
}

enum ContrastLevel {
    Low = 1,
    Medium = 2,
    High = 3,
}

const editorBackground: HexColor = "#171B36";
const mainForeground: HexColor = "#E4D6F3";

const tokens: ThemeToken[] = [
    { name: "editor.background", value: editorBackground, category: "background" },
    { name: "editor.foreground", value: mainForeground, category: "foreground" },
    { name: "keyword", value: "#8996F0", category: "accent" },
];

function getToken<T extends ThemeToken>(items: T[], name: string): T | undefined {
    return items.find((item) => item.name === name);
}

class ContrastChecker {
    constructor(public readonly level: ContrastLevel = ContrastLevel.High) {}

    describe(): string {
        return `Contrast level: ${ContrastLevel[this.level]}`;
    }
}

const checker = new ContrastChecker();
console.log(getToken(tokens, "keyword")?.value, checker.describe());
