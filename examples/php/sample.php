<?php
declare(strict_types=1);

namespace ThemePreview;

final class Sample
{
    public const VERSION = '1.0.0';

    public function __construct(
        private string $name = 'Hennnachoco Blue Archive (Dark)',
    ) {
    }

    public function describe(bool $enabled = true): string
    {
        if (!$enabled) {
            return 'Preview disabled';
        }

        return "{$this->name} (version " . self::VERSION . ")";
    }
}

function preview_name(): string
{
    return (new Sample())->describe();
}

echo preview_name();
?>
