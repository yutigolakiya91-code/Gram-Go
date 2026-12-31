$video = 'C:\Users\HP\.gemini\antigravity\brain\aca559ad-55fa-4e99-ab9e-1ef428e442fa\.user_uploaded\media_1795842535860_1387b48a.mp4'
$outDir = 'C:\Users\HP\.gemini\antigravity\brain\aca559ad-55fa-4e99-ab9e-1ef428e442fa\video_frames'
if (!(Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir }
& 'C:\Program Files\Wondershare\Recoverit - Data Recovery\ffmpeg.exe' -i $video -vf 'fps=1/2' (Join-Path $outDir 'frame_%03d.jpg') -hide_banner
Get-ChildItem $outDir | Measure-Object | Select-Object -ExpandProperty Count
Get-ChildItem $outDir | Select-Object -First 15 -ExpandProperty Name
