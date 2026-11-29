using System;

namespace ThemePreview;

[AttributeUsage(AttributeTargets.Class)]
public sealed class PreviewAttribute : Attribute
{
}

public enum ContrastLevel
{
    Low = 1,
    Medium = 2,
    High = 3
}

[Preview]
public sealed class Sample
{
    public const string ThemeVersion = "1.0.0";

    public string Name { get; }

    public Sample(string name)
    {
        Name = name;
    }

    public string Describe(ContrastLevel level) =>
        $"{Name} ({ThemeVersion}) - {level}";
}
