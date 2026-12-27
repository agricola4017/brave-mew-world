<#
.SYNOPSIS
  Cleans Nano Banana generated assets in assets/generated/:
    - Sprite PNGs (pose_*.png, dish_*.png, fac_*.png): border BFS flood-fill removing
      near-white background without touching interior white fur/rice, trims transparent
      borders with 4px padding, and downscales proportionally (260px sprites / 320px dishes).
    - Backdrops (bg_*.jpg / bg_*.png): resizes to max width 756px and writes JPEG quality 82.
#>
param(
  [string]$GenDir = (Join-Path (Split-Path -Parent $PSScriptRoot) "assets\generated")
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

if (-not (Test-Path $GenDir)) {
  Write-Output "No assets/generated directory at $GenDir; nothing to clean."
  exit 0
}

function Save-Jpeg {
  param([System.Drawing.Bitmap]$Bmp, [string]$OutPath, [long]$Quality = 82)
  $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
  $enc = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $enc.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $Quality)
  $Bmp.Save($OutPath, $codec, $enc)
  $enc.Dispose()
}

function Resize-Bitmap {
  param([System.Drawing.Bitmap]$Src, [int]$MaxDim, [bool]$ByWidthOnly = $false)
  $w = $Src.Width; $h = $Src.Height
  if ($ByWidthOnly) {
    if ($w -le $MaxDim) { return $Src.Clone() }
    $scale = $MaxDim / [double]$w
  } else {
    $m = [Math]::Max($w, $h)
    if ($m -le $MaxDim) { return $Src.Clone() }
    $scale = $MaxDim / [double]$m
  }
  $nw = [Math]::Max(1, [int][Math]::Round($w * $scale))
  $nh = [Math]::Max(1, [int][Math]::Round($h * $scale))
  $dst = New-Object System.Drawing.Bitmap($nw, $nh, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($dst)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear([System.Drawing.Color]::Transparent)
  $g.DrawImage($Src, 0, 0, $nw, $nh)
  $g.Dispose()
  return $dst
}

function Remove-BorderWhite {
  param([System.Drawing.Bitmap]$Src, [int]$Thresh = 234, [int]$Pad = 4)
  $w = $Src.Width; $h = $Src.Height
  $bmp = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage($Src, 0, 0, $w, $h)
  $g.Dispose()

  $rect = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
  $bd = $bmp.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $stride = $bd.Stride
  $len = $stride * $h
  $buf = New-Object byte[] $len
  [System.Runtime.InteropServices.Marshal]::Copy($bd.Scan0, $buf, 0, $len)

  $total = $w * $h
  $visited = New-Object byte[] $total
  $q = New-Object System.Collections.Generic.Queue[int]

  # Helper: check near-white or very bright neutral pixel (B,G,R,A layout)
  function Is-Bg([int]$idx) {
    $a = $buf[$idx + 3]
    if ($a -lt 25) { return $true }
    $b = $buf[$idx]; $gg = $buf[$idx + 1]; $r = $buf[$idx + 2]
    $minc = [Math]::Min($r, [Math]::Min($gg, $b))
    $maxc = [Math]::Max($r, [Math]::Max($gg, $b))
    return ($minc -ge $Thresh -and ($maxc - $minc) -le 26)
  }

  for ($x = 0; $x -lt $w; $x++) {
    foreach ($y in @(0, ($h - 1))) {
      $p = $y * $w + $x
      if ($visited[$p] -eq 0 -and (Is-Bg ($y * $stride + $x * 4))) {
        $visited[$p] = 1
        $q.Enqueue($p)
      }
    }
  }
  for ($y = 1; $y -lt ($h - 1); $y++) {
    foreach ($x in @(0, ($w - 1))) {
      $p = $y * $w + $x
      if ($visited[$p] -eq 0 -and (Is-Bg ($y * $stride + $x * 4))) {
        $visited[$p] = 1
        $q.Enqueue($p)
      }
    }
  }

  # BFS flood fill from borders
  while ($q.Count -gt 0) {
    $p = $q.Dequeue()
    $x = $p % $w
    $y = [int](($p - $x) / $w)
    $i = $y * $stride + $x * 4
    $buf[$i + 3] = 0

    if ($x -gt 0) {
      $np = $p - 1
      if ($visited[$np] -eq 0 -and (Is-Bg ($y * $stride + ($x - 1) * 4))) { $visited[$np] = 1; $q.Enqueue($np) }
    }
    if ($x -lt ($w - 1)) {
      $np = $p + 1
      if ($visited[$np] -eq 0 -and (Is-Bg ($y * $stride + ($x + 1) * 4))) { $visited[$np] = 1; $q.Enqueue($np) }
    }
    if ($y -gt 0) {
      $np = $p - $w
      if ($visited[$np] -eq 0 -and (Is-Bg (($y - 1) * $stride + $x * 4))) { $visited[$np] = 1; $q.Enqueue($np) }
    }
    if ($y -lt ($h - 1)) {
      $np = $p + $w
      if ($visited[$np] -eq 0 -and (Is-Bg (($y + 1) * $stride + $x * 4))) { $visited[$np] = 1; $q.Enqueue($np) }
    }
  }

  # Softly feather 1px anti-alias white fringe adjacent to removed background
  $minX = $w; $minY = $h; $maxX = -1; $maxY = -1
  for ($y = 0; $y -lt $h; $y++) {
    for ($x = 0; $x -lt $w; $x++) {
      $p = $y * $w + $x
      $i = $y * $stride + $x * 4
      if ($buf[$i + 3] -gt 0) {
        $b = $buf[$i]; $gg = $buf[$i + 1]; $r = $buf[$i + 2]
        $lum = ($r + $gg + $b) / 3.0
        $maxc = [Math]::Max($r, [Math]::Max($gg, $b))
        $minc = [Math]::Min($r, [Math]::Min($gg, $b))
        if ($lum -ge 205 -and ($maxc - $minc) -le 26) {
          $adjBg = $false
          if ($x -gt 0 -and $visited[$p - 1] -eq 1) { $adjBg = $true }
          elseif ($x -lt ($w - 1) -and $visited[$p + 1] -eq 1) { $adjBg = $true }
          elseif ($y -gt 0 -and $visited[$p - $w] -eq 1) { $adjBg = $true }
          elseif ($y -lt ($h - 1) -and $visited[$p + $w] -eq 1) { $adjBg = $true }
          if ($adjBg) {
            $alpha = [int][Math]::Max(0, [Math]::Min(255, (242 - $lum) * 6.0))
            $buf[$i + 3] = [byte]$alpha
          }
        }
      }
      if ($buf[$i + 3] -gt 12) {
        if ($x -lt $minX) { $minX = $x }
        if ($x -gt $maxX) { $maxX = $x }
        if ($y -lt $minY) { $minY = $y }
        if ($y -gt $maxY) { $maxY = $y }
      }
    }
  }

  [System.Runtime.InteropServices.Marshal]::Copy($buf, 0, $bd.Scan0, $len)
  $bmp.UnlockBits($bd)

  if ($maxX -lt $minX -or $maxY -lt $minY) { return $bmp }

  $cx = [Math]::Max(0, $minX - $Pad)
  $cy = [Math]::Max(0, $minY - $Pad)
  $cw = [Math]::Min($w - $cx, ($maxX - $minX + 1) + $Pad * 2)
  $ch = [Math]::Min($h - $cy, ($maxY - $minY + 1) + $Pad * 2)
  $crop = New-Object System.Drawing.Bitmap($cw, $ch, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $cg = [System.Drawing.Graphics]::FromImage($crop)
  $cg.Clear([System.Drawing.Color]::Transparent)
  $cg.DrawImage($bmp, (New-Object System.Drawing.Rectangle(0, 0, $cw, $ch)), $cx, $cy, $cw, $ch, [System.Drawing.GraphicsUnit]::Pixel)
  $cg.Dispose()
  $bmp.Dispose()
  return $crop
}

$files = Get-ChildItem -Path $GenDir -File | Sort-Object Name
if (-not $files) {
  Write-Output "No files found in $GenDir."
  exit 0
}

foreach ($f in $files) {
  $stem = [System.IO.Path]::GetFileNameWithoutExtension($f.Name)
  $ext = $f.Extension.ToLowerInvariant()
  if ($ext -notin @(".png", ".jpg", ".jpeg", ".webp")) { continue }

  try {
    $img = [System.Drawing.Image]::FromFile($f.FullName)
    $src = New-Object System.Drawing.Bitmap($img)
    $img.Dispose()
  } catch {
    Write-Output "SKIP (unreadable): $($f.Name)"
    continue
  }

  if ($stem -like "bg_*") {
    $resized = Resize-Bitmap -Src $src -MaxDim 756 -ByWidthOnly $true
    $src.Dispose()
    $outPath = Join-Path $GenDir ($stem + ".jpg")
    if ($f.FullName -ne $outPath -and (Test-Path $f.FullName)) { Remove-Item $f.FullName -Force }
    Save-Jpeg -Bmp $resized -OutPath $outPath -Quality 82
    Write-Output ("BG  {0,-28} {1}x{2} ({3} KB)" -f ($stem + ".jpg"), $resized.Width, $resized.Height, [Math]::Round((Get-Item $outPath).Length / 1KB, 1))
    $resized.Dispose()
  } else {
    $maxDim = if ($stem -like "dish_*") { 320 } else { 260 }
    # Pre-scale huge raw images first so BFS runs quickly in PowerShell
    $pre = Resize-Bitmap -Src $src -MaxDim 640 -ByWidthOnly $false
    $src.Dispose()
    $cleaned = Remove-BorderWhite -Src $pre -Thresh 234 -Pad 4
    $pre.Dispose()
    $final = Resize-Bitmap -Src $cleaned -MaxDim $maxDim -ByWidthOnly $false
    $cleaned.Dispose()
    $outPath = Join-Path $GenDir ($stem + ".png")
    if ($f.FullName -ne $outPath -and (Test-Path $f.FullName)) { Remove-Item $f.FullName -Force }
    $final.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    Write-Output ("SPR {0,-28} {1}x{2} ({3} KB)" -f ($stem + ".png"), $final.Width, $final.Height, [Math]::Round((Get-Item $outPath).Length / 1KB, 1))
    $final.Dispose()
  }
}
