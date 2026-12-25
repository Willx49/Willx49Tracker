# Cartes de TTYD : convertit les PNG listés par ttyd_build.py (ttyd_maps.txt) en JPG dans items/ttyd/maps.
# Usage, après ttyd_build.py : powershell -File ttyd_maps.ps1
Set-Location $PSScriptRoot
Add-Type -AssemblyName System.Drawing
$enc = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$quality = New-Object Drawing.Imaging.EncoderParameters 1
$quality.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), ([long]85)
foreach ($line in Get-Content ttyd_maps.txt -Encoding UTF8) {
    $src, $dst = $line.Split('|')
    $image = [Drawing.Image]::FromFile($src)
    $scale = [Math]::Min(1.0, 1752.0 / $image.Width)
    $bitmap = New-Object Drawing.Bitmap ([int]($image.Width * $scale)), ([int]($image.Height * $scale))
    $g = [Drawing.Graphics]::FromImage($bitmap)
    $g.Clear([Drawing.Color]::Black)
    $g.InterpolationMode = 'HighQualityBicubic'
    $g.DrawImage($image, 0, 0, $bitmap.Width, $bitmap.Height)
    $bitmap.Save($dst, $enc, $quality)
    $g.Dispose(); $bitmap.Dispose(); $image.Dispose()
}
Remove-Item ttyd_maps.txt
