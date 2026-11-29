"""A small Python preview for syntax highlighting."""

from dataclasses import dataclass
from enum import Enum
from typing import Final


APP_NAME: Final[str] = "Hennnachoco Blue Archive"
MAX_RETRIES: Final[int] = 3


class ThemeMode(Enum):
    DARK = "dark"
    LIGHT = "light"


@dataclass
class ThemeSettings:
    name: str
    background: str = "#171B36"
    accent: str = "#6D7CCE"
    enabled: bool = True


def build_theme(settings: ThemeSettings) -> dict[str, str | bool]:
    """Return a small theme configuration."""
    if not settings.enabled:
        raise ValueError("Theme preview is disabled")

    print(f"Loading {settings.name}...")
    return {
        "background": settings.background,
        "accent": settings.accent,
        "mode": ThemeMode.DARK.value,
        "retries": MAX_RETRIES,
    }


if __name__ == "__main__":
    current = ThemeSettings(name=APP_NAME)
    preview = build_theme(current)
    # Inspect variables, functions, strings, numbers, and properties.
    breakpoint_value = preview.get("accent")
    print(f"Preview accent: {breakpoint_value}")
