// swift-tools-version: 5.9
import PackageDescription

// Capacitor лежит прямо в репозитории (папка capacitor-ios), чтобы на Mac хватало одного Xcode.
// После "npx cap sync ios" верните путь на capacitor-ios, если CLI его поменяет.
let package = Package(
    name: "CapApp-SPM",
    platforms: [.iOS(.v16)],
    products: [
        .library(
            name: "CapApp-SPM",
            targets: ["CapApp-SPM"])
    ],
    dependencies: [
        .package(name: "capacitor-ios", path: "capacitor-ios")
    ],
    targets: [
        .target(
            name: "CapApp-SPM",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor-ios")
            ]
        )
    ]
)
