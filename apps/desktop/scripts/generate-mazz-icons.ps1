$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

$sourcePath = 'D:\Mazz Laef\icones\Image ChatGPT 4 oct. 2026, 16_37_59-5.ico'
$expectedSourceHash = '76EC3037C9A16DF2A61E52D031200E1B583EE2DA9D44F9707AC98311F5551AB1'
$resourceDirectory = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\resources'))
$sourceOutputPath = Join-Path $resourceDirectory 'icon-windows.ico'
$builderIconPath = Join-Path $resourceDirectory 'icon-windows-installer.ico'

if (-not (Test-Path -LiteralPath $sourcePath -PathType Leaf)) {
  throw "MAZZ icon source is missing: $sourcePath"
}

$sourceBytes = [IO.File]::ReadAllBytes($sourcePath)
$sourceHash = (Get-FileHash -LiteralPath $sourcePath -Algorithm SHA256).Hash
if ($sourceHash -ne $expectedSourceHash) {
  throw 'MAZZ icon source hash differs from the approved local asset.'
}

$iconCount = [BitConverter]::ToUInt16($sourceBytes, 4)
$largestFrame = $null
$sourceSizes = [Collections.Generic.HashSet[int]]::new()
for ($index = 0; $index -lt $iconCount; $index++) {
  $entryOffset = 6 + 16 * $index
  $width = [int]$sourceBytes[$entryOffset]
  if ($width -eq 0) { $width = 256 }
  [void]$sourceSizes.Add($width)
  if ($width -gt 0 -and ($largestFrame -eq $null -or $width -gt $largestFrame.Width)) {
    $frameOffset = [int][BitConverter]::ToUInt32($sourceBytes, $entryOffset + 12)
    $frameLength = [int][BitConverter]::ToUInt32($sourceBytes, $entryOffset + 8)
    $frameBytes = [byte[]]::new($frameLength)
    [Array]::Copy($sourceBytes, $frameOffset, $frameBytes, 0, $frameLength)
    $largestFrame = [pscustomobject]@{ Width = $width; Bytes = $frameBytes }
  }
}

if ($largestFrame -eq $null -or $largestFrame.Width -ne 256) {
  throw 'MAZZ icon source must contain a 256-pixel frame.'
}
foreach ($requiredSize in @(16, 32, 48, 64, 128, 256)) {
  if (-not $sourceSizes.Contains($requiredSize)) {
    throw "MAZZ icon source is missing its required ${requiredSize}-pixel frame."
  }
}

[void][IO.Directory]::CreateDirectory($resourceDirectory)
[IO.File]::WriteAllBytes($sourceOutputPath, $sourceBytes)

$sourceStream = [IO.MemoryStream]::new($largestFrame.Bytes)
$sourceImage = [Drawing.Image]::FromStream($sourceStream, $true, $true)

function New-PngFrame([Drawing.Image]$Image, [int]$Size) {
  $bitmap = [Drawing.Bitmap]::new($Size, $Size, [Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics = [Drawing.Graphics]::FromImage($bitmap)
  try {
    $graphics.Clear([Drawing.Color]::Transparent)
    $graphics.CompositingQuality = [Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graphics.InterpolationMode = [Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.PixelOffsetMode = [Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.SmoothingMode = [Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.DrawImage($Image, [Drawing.Rectangle]::new(0, 0, $Size, $Size))
    $stream = [IO.MemoryStream]::new()
    try {
      $bitmap.Save($stream, [Drawing.Imaging.ImageFormat]::Png)
      return ,$stream.ToArray()
    }
    finally {
      $stream.Dispose()
    }
  }
  finally {
    $graphics.Dispose()
    $bitmap.Dispose()
  }
}

function Write-MultiSizeIco([string]$Path, [int[]]$Sizes, [hashtable]$Frames) {
  $stream = [IO.MemoryStream]::new()
  $writer = [IO.BinaryWriter]::new($stream)
  try {
    $writer.Write([UInt16]0)
    $writer.Write([UInt16]1)
    $writer.Write([UInt16]$Sizes.Count)
    $dataOffset = 6 + 16 * $Sizes.Count
    foreach ($size in $Sizes) {
      $png = [byte[]]$Frames[$size]
      $dimension = if ($size -eq 256) { [byte]0 } else { [byte]$size }
      $writer.Write($dimension)
      $writer.Write($dimension)
      $writer.Write([byte]0)
      $writer.Write([byte]0)
      $writer.Write([UInt16]1)
      $writer.Write([UInt16]32)
      $writer.Write([UInt32]$png.Length)
      $writer.Write([UInt32]$dataOffset)
      $dataOffset += $png.Length
    }
    foreach ($size in $Sizes) { $writer.Write([byte[]]$Frames[$size]) }
    $writer.Flush()
    [IO.File]::WriteAllBytes($Path, $stream.ToArray())
  }
  finally {
    $writer.Dispose()
    $stream.Dispose()
  }
}

try {
  $frames = @{}
  foreach ($size in @(16, 20, 24, 32, 40, 48, 64, 128, 256, 512)) {
    $frames[$size] = [byte[]](New-PngFrame $sourceImage $size)
  }

  foreach ($name in @('icon.png', 'icon-windows.png', 'icon-macos.png')) {
    [IO.File]::WriteAllBytes((Join-Path $resourceDirectory $name), $frames[512])
  }
  Write-MultiSizeIco $builderIconPath @(16, 24, 32, 48, 64, 128, 256) $frames
  Write-MultiSizeIco (Join-Path $resourceDirectory 'tray-windows.ico') @(16, 20, 24, 32, 40, 48) $frames

  $copiedHash = (Get-FileHash -LiteralPath $sourceOutputPath -Algorithm SHA256).Hash
  if ($copiedHash -ne $expectedSourceHash) {
    throw 'The copied MAZZ icon does not match the approved source bytes.'
  }
  Write-Output "MAZZ icons generated from source SHA-256 $expectedSourceHash."
}
finally {
  $sourceImage.Dispose()
  $sourceStream.Dispose()
}
