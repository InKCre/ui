import Foundation
import InKCreLogoAssets

guard let png = InKCreLogoAssets.bundle.url(
    forResource: "inkcre-black-white-32px@2x", withExtension: "png",
    subdirectory: "png/2x/black-white"
) else {
    throw CocoaError(.fileNoSuchFile)
}
let data = try Data(contentsOf: png)
let pngSignature: [UInt8] = [137, 80, 78, 71, 13, 10, 26, 10]
guard data.count > pngSignature.count, data.starts(with: pngSignature) else {
    throw CocoaError(.fileReadCorruptFile)
}
print("InKCreLogoAssets: read \(png.lastPathComponent) (\(data.count) bytes) from the package bundle.")
