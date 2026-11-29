#include <stdio.h>

#define THEME_VERSION "1.0.0"

typedef struct {
    const char *name;
    const char *background;
} ThemePreview;

enum Accent {
    ACCENT_BLUE = 1,
    ACCENT_MINT = 2
};

static const char *THEME_NAME = "Hennnachoco Blue Archive (Dark)";

void print_preview(const ThemePreview *preview) {
    printf("%s: %s\n", preview->name, preview->background);
}

int main(void) {
    const ThemePreview preview = {THEME_NAME, "#171B36"};
    print_preview(&preview);
    printf("Version %s, accent %d\n", THEME_VERSION, ACCENT_BLUE);
    return 0;
}
