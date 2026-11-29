#include <iostream>
#include <string>
#include <utility>

namespace theme_preview {

enum class Accent {
    Blue,
    Mint,
    Lavender
};

class Theme {
public:
    static constexpr const char *version = "1.0.0";

    explicit Theme(std::string name) : name_(std::move(name)) {}

    [[nodiscard]] std::string describe(Accent accent) const {
        return name_ + " / " + std::to_string(static_cast<int>(accent));
    }

private:
    std::string name_;
};

} // namespace theme_preview

int main() {
    theme_preview::Theme theme("Hennnachoco Blue Archive (Dark)");
    std::cout << theme.describe(theme_preview::Accent::Blue) << '\n';
}
