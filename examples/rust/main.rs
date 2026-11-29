use std::fmt;

const THEME_VERSION: &str = "1.0.0";

#[derive(Debug)]
enum Accent {
    Blue,
    Mint,
    Lavender,
}

#[derive(Debug)]
struct ThemePreview {
    name: String,
    enabled: bool,
}

impl ThemePreview {
    #[must_use]
    fn describe(&self, accent: Accent) -> String {
        format!("{} ({THEME_VERSION}) - {accent:?}", self.name)
    }
}

fn main() {
    let preview = ThemePreview {
        name: String::from("Hennnachoco Blue Archive (Dark)"),
        enabled: true,
    };

    if preview.enabled {
        println!("{}", preview.describe(Accent::Blue));
    }
}
