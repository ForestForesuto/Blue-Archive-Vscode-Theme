package main

import "fmt"

const themeVersion = "1.0.0"

type Palette struct {
    Name       string
    Background string
    Enabled    bool
}

func describe(p Palette) string {
    return fmt.Sprintf("%s (%s): %s", p.Name, themeVersion, p.Background)
}

func main() {
    preview := Palette{
        Name:       "Hennnachoco Blue Archive (Dark)",
        Background: "#171B36",
        Enabled:    true,
    }
    fmt.Println(describe(preview))
}
