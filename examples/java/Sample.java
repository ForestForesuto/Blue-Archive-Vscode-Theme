package preview;

import java.util.List;

@Deprecated
public final class Sample {
    private static final String THEME_NAME = "Hennnachoco Blue Archive (Dark)";

    public enum ContrastLevel {
        LOW,
        MEDIUM,
        HIGH
    }

    public String describe(ContrastLevel level) {
        return THEME_NAME + ": " + level.name();
    }

    public static void main(String[] args) {
        List<String> accents = List.of("#82B1FF", "#D6A0F5", "#70D6C2");
        System.out.println(new Sample().describe(ContrastLevel.HIGH));
        System.out.println(accents);
    }
}
