// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "LogoConsumer",
    dependencies: [.package(name: "InKCreUI", path: "../..")],
    targets: [
        .executableTarget(
            name: "LogoConsumer",
            dependencies: [.product(name: "InKCreLogoAssets", package: "InKCreUI")])
    ]
)
