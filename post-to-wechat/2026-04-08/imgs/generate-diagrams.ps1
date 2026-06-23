Add-Type -AssemblyName System.Drawing

function C($r,$g,$b){ [System.Drawing.Color]::FromArgb($r,$g,$b) }
function RoundedPath([float]$x,[float]$y,[float]$w,[float]$h,[float]$r){
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $r * 2
  $p.AddArc($x,$y,$d,$d,180,90)
  $p.AddArc($x+$w-$d,$y,$d,$d,270,90)
  $p.AddArc($x+$w-$d,$y+$h-$d,$d,$d,0,90)
  $p.AddArc($x,$y+$h-$d,$d,$d,90,90)
  $p.CloseFigure(); return $p
}
function Box($g,$x,$y,$w,$h,$fill,$border){
  $path = RoundedPath $x $y $w $h 22
  $b = New-Object System.Drawing.SolidBrush($fill)
  $p = New-Object System.Drawing.Pen($border,3)
  $g.FillPath($b,$path); $g.DrawPath($p,$path)
  $b.Dispose(); $p.Dispose(); $path.Dispose()
}
function Txt($g,$text,$font,$brush,$x,$y,$w,$h){
  $sf = New-Object System.Drawing.StringFormat
  $sf.Alignment = [System.Drawing.StringAlignment]::Center
  $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
  $g.DrawString($text,$font,$brush,[System.Drawing.RectangleF]::new($x,$y,$w,$h),$sf)
  $sf.Dispose()
}
function Arrow($g,$x1,$y1,$x2,$y2,$color,$width=5){
  $p = New-Object System.Drawing.Pen($color,$width)
  $cap = New-Object System.Drawing.Drawing2D.AdjustableArrowCap(10,10,$true)
  $p.CustomEndCap = $cap
  $p.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $p.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $g.DrawLine($p,$x1,$y1,$x2,$y2)
  $cap.Dispose(); $p.Dispose()
}
function Canvas($path){
  $bmp = New-Object System.Drawing.Bitmap 1920,1080
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $g.Clear((C 247 245 241))
  @{bmp=$bmp;g=$g;path=$path}
}
function SaveCanvas($c){ $c.bmp.Save($c.path,[System.Drawing.Imaging.ImageFormat]::Png); $c.g.Dispose(); $c.bmp.Dispose() }

function Fonts(){
  @{
    title = New-Object System.Drawing.Font('Microsoft YaHei UI',34,[System.Drawing.FontStyle]::Bold)
    subtitle = New-Object System.Drawing.Font('Microsoft YaHei UI',18,[System.Drawing.FontStyle]::Regular)
    box = New-Object System.Drawing.Font('Microsoft YaHei UI',24,[System.Drawing.FontStyle]::Bold)
    boxSmall = New-Object System.Drawing.Font('Microsoft YaHei UI',18,[System.Drawing.FontStyle]::Regular)
    note = New-Object System.Drawing.Font('Microsoft YaHei UI',16,[System.Drawing.FontStyle]::Regular)
    coverTitle = New-Object System.Drawing.Font('Microsoft YaHei UI',54,[System.Drawing.FontStyle]::Bold)
    coverSub = New-Object System.Drawing.Font('Microsoft YaHei UI',34,[System.Drawing.FontStyle]::Bold)
  }
}
function DisposeFonts($f){ $f.Values | ForEach-Object { $_.Dispose() } }

function DrawCover($path){
  $c = Canvas $path; $g = $c.g; $f = Fonts
  $dark = New-Object System.Drawing.SolidBrush((C 33 52 72))
  $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  $g.DrawString('医院系统与 AI 产品',$f.coverTitle,$dark,430,70)
  $g.DrawString('先看关系，再看名词',$f.coverSub,$dark,600,150)
  Box $g 390 730 1140 120 (C 79 112 147) (C 79 112 147)
  Box $g 500 540 920 110 (C 91 148 142) (C 91 148 142)
  Box $g 600 380 720 100 (C 214 165 87) (C 214 165 87)
  Box $g 710 240 500 90 (C 122 145 166) (C 122 145 166)
  Txt $g '医院流程底座' $f.coverSub $white 390 750 1140 75
  Txt $g '病历 / 检验 / 影像' $f.coverSub $white 500 557 920 60
  Txt $g '病案质控 / 慢病管理' $f.coverSub $dark 600 398 720 60
  Txt $g 'AI 能力层' $f.coverSub $dark 710 255 500 55
  Arrow $g 960 730 960 650 (C 100 132 160)
  Arrow $g 960 540 960 480 (C 100 132 160)
  Arrow $g 960 380 960 330 (C 100 132 160)
  $g.DrawString('一个还在建立认知的学生视角',$f.subtitle,$dark,700,900)
  SaveCanvas $c; DisposeFonts $f; $dark.Dispose(); $white.Dispose()
}

function DrawFlow($path){
  $c = Canvas $path; $g = $c.g; $f = Fonts
  $dark = New-Object System.Drawing.SolidBrush((C 39 47 56))
  $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  $g.DrawString('当我顺着一个患者走一遍，系统关系就开始清楚了',$f.title,$dark,60,40)
  $g.DrawString('我现在会先用一条业务流和一条数据流，把 HIS、电子病历、LIS、RIS、PACS 串起来',$f.subtitle,$dark,64,96)
  Box $g 80 260 180 120 (C 237 244 249) (C 117 145 166)
  Txt $g '患者进入医院' $f.box $dark 80 260 180 120
  Box $g 330 230 230 170 (C 79 112 147) (C 79 112 147)
  Txt $g "HIS`n挂号 / 建档`n收费 / 住院" $f.box $white 330 248 230 130
  Box $g 640 220 260 190 (C 91 148 142) (C 91 148 142)
  Txt $g "电子病历`n接诊 / 诊断`n病程 / 出院" $f.box $white 640 240 260 145
  Box $g 1010 150 240 150 (C 214 165 87) (C 214 165 87)
  Txt $g "LIS`n检验申请`n结果 / 报告" $f.box $white 1010 165 240 120
  Box $g 1010 430 240 150 (C 213 123 109) (C 213 123 109)
  Txt $g "RIS`n影像申请`n执行 / 报告" $f.box $white 1010 445 240 120
  Box $g 1370 430 280 150 (C 109 143 136) (C 109 143 136)
  Txt $g "PACS`n图像存储`n传输 / 调阅" $f.box $white 1370 445 280 120
  Arrow $g 260 320 330 320 (C 87 113 138)
  Arrow $g 560 320 640 320 (C 87 113 138)
  Arrow $g 900 300 1010 225 (C 196 155 76)
  Arrow $g 900 340 1010 505 (C 208 116 101)
  Arrow $g 1250 505 1370 505 (C 103 132 126)
  Arrow $g 1510 430 1510 325 (C 103 132 126)
  Arrow $g 1510 325 900 325 (C 103 132 126)
  $g.DrawString('流程入口',$f.note,$dark,385,415)
  $g.DrawString('临床记录中心',$f.note,$dark,715,420)
  $g.DrawString('检验',$f.note,$dark,930,205)
  $g.DrawString('影像流程',$f.note,$dark,920,540)
  $g.DrawString('图像进入 PACS',$f.note,$dark,1270,540)
  $g.DrawString('结果回到电子病历',$f.note,$dark,1260,285)
  Box $g 120 760 1480 110 (C 255 248 243) (C 217 132 110)
  Txt $g '我原来最容易混淆的是：RIS 更偏影像流程和报告，PACS 更偏图像存储、传输和调阅' $f.boxSmall $dark 140 780 1440 70
  SaveCanvas $c; DisposeFonts $f; $dark.Dispose(); $white.Dispose()
}

function DrawQC($path){
  $c = Canvas $path; $g = $c.g; $f = Fonts
  $dark = New-Object System.Drawing.SolidBrush((C 39 47 56))
  $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  $g.DrawString('看到病案、编码和质控后，我开始理解“后面那一层”',$f.title,$dark,60,40)
  $g.DrawString('病案质控不是入口系统，而是接在已有系统之后，汇总已有数据再做审核和增强',$f.subtitle,$dark,64,96)
  Box $g 170 720 220 110 (C 224 238 241) (C 128 161 170)
  Box $g 450 720 220 110 (C 224 238 241) (C 128 161 170)
  Box $g 730 720 220 110 (C 224 238 241) (C 128 161 170)
  Box $g 1010 720 260 110 (C 224 238 241) (C 128 161 170)
  Txt $g '电子病历' $f.box $dark 170 720 220 110
  Txt $g '检验结果' $f.box $dark 450 720 220 110
  Txt $g '影像报告' $f.box $dark 730 720 220 110
  Txt $g "病案首页`n编码" $f.box $dark 1010 725 260 100
  Box $g 280 470 910 150 (C 244 234 208) (C 198 162 93)
  Txt $g "病案质控`n缺项检查  /  时点检查  /  前后冲突  /  首页一致性" $f.box $dark 300 490 870 110
  Box $g 220 180 1030 170 (C 98 126 156) (C 98 126 156)
  Txt $g "AI 增强层`n提醒  /  审核  /  归纳  /  生成  /  预测" $f.box $white 240 205 990 120
  Box $g 1380 230 210 90 (C 255 245 240) (C 217 132 110)
  Box $g 1380 360 210 90 (C 255 245 240) (C 217 132 110)
  Txt $g '医生' $f.box $dark 1380 230 210 90
  Txt $g '管理者' $f.box $dark 1380 360 210 90
  Box $g 1320 600 460 120 (C 255 245 240) (C 217 132 110)
  Txt $g "我现在会把这类产品理解成：`n接在已有系统之后做增强" $f.boxSmall $dark 1345 620 410 75
  Arrow $g 280 720 370 620 (C 128 161 170)
  Arrow $g 560 720 560 620 (C 128 161 170)
  Arrow $g 840 720 840 620 (C 128 161 170)
  Arrow $g 1140 720 1100 620 (C 128 161 170)
  Arrow $g 390 470 390 350 (C 217 132 110)
  Arrow $g 620 470 620 350 (C 217 132 110)
  Arrow $g 850 470 850 350 (C 217 132 110)
  Arrow $g 1080 470 1080 350 (C 217 132 110)
  Arrow $g 1250 265 1380 275 (C 217 132 110)
  Arrow $g 1250 315 1380 405 (C 217 132 110)
  SaveCanvas $c; DisposeFonts $f; $dark.Dispose(); $white.Dispose()
}

function DrawBase($path){
  $c = Canvas $path; $g = $c.g; $f = Fonts
  $dark = New-Object System.Drawing.SolidBrush((C 39 47 56))
  $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  $g.DrawString('关于 HIS，我现在更愿意先保留一个谨慎判断',$f.title,$dark,60,40)
  $g.DrawString('我现在更愿意把它理解成：流程底座仍然重要，但规则和能力层可能会先被重写',$f.subtitle,$dark,64,96)
  Box $g 260 760 1120 120 (C 79 112 147) (C 79 112 147)
  Box $g 260 560 1120 120 (C 91 148 142) (C 91 148 142)
  Box $g 260 360 1120 120 (C 214 165 87) (C 214 165 87)
  Box $g 260 160 1120 120 (C 122 145 166) (C 122 145 166)
  Txt $g '流程底座：HIS / 患者身份 / 就诊主线 / 收费结算' $f.box $white 280 782 1080 72
  Txt $g '临床数据层：电子病历 / LIS / RIS / PACS' $f.box $white 280 582 1080 72
  Txt $g '管理与延伸层：病案首页 / 编码 / 质控 / 慢病管理' $f.box $dark 280 382 1080 72
  Txt $g 'AI 能力层：提醒 / 生成 / 预测 / 归纳' $f.box $dark 280 182 1080 72
  Arrow $g 820 760 820 680 (C 100 132 160)
  Arrow $g 820 560 820 480 (C 100 132 160)
  Arrow $g 820 360 820 280 (C 100 132 160)
  Box $g 1460 320 320 280 (C 255 245 240) (C 217 132 110)
  Txt $g "我现在更愿意这样记：`n1. 底座仍然重要`n2. 形态可能演进`n3. 规则与能力层更可能先被重写" $f.boxSmall $dark 1485 340 270 235
  SaveCanvas $c; DisposeFonts $f; $dark.Dispose(); $white.Dispose()
}

function DrawMini($path){
  $c = Canvas $path; $g = $c.g; $f = Fonts
  $dark = New-Object System.Drawing.SolidBrush((C 39 47 56))
  $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  $g.DrawString('如果最后只留下一张最小地图，我会怎么记',$f.title,$dark,60,40)
  $g.DrawString('我会先记顺序，再记每一层大概负责什么',$f.subtitle,$dark,64,96)
  Box $g 720 170 480 78 (C 79 112 147) (C 79 112 147)
  Txt $g '患者进入医院' $f.box $white 720 178 480 60
  Arrow $g 960 248 960 300 (C 100 132 160)
  Box $g 650 300 620 86 (C 79 112 147) (C 79 112 147)
  Txt $g 'HIS：挂号 / 建档 / 收费 / 住院' $f.box $white 670 312 580 60
  Arrow $g 960 386 960 440 (C 100 132 160)
  Box $g 600 440 720 92 (C 91 148 142) (C 91 148 142)
  Txt $g '电子病历：接诊 / 诊断 / 病程 / 出院小结' $f.box $white 620 455 680 60
  Arrow $g 840 532 700 620 (C 196 155 76)
  Arrow $g 1080 532 1220 620 (C 208 116 101)
  Box $g 430 620 320 92 (C 214 165 87) (C 214 165 87)
  Box $g 1170 620 320 92 (C 213 123 109) (C 213 123 109)
  Txt $g 'LIS：检验结果' $f.box $white 450 635 280 58
  Txt $g 'RIS：影像流程' $f.box $white 1190 635 280 58
  Arrow $g 1490 666 1640 666 (C 103 132 126)
  Box $g 1625 620 210 92 (C 109 143 136) (C 109 143 136)
  Txt $g 'PACS' $f.box $white 1625 635 210 58
  $g.DrawString('图像进入 PACS', $f.note, $dark, 1470, 600)
  Arrow $g 590 712 960 775 (C 103 132 126)
  Arrow $g 1330 712 990 775 (C 103 132 126)
  $g.DrawString('结果回到临床侧', $f.note, $dark, 770, 690)
  Box $g 520 800 880 86 (C 214 165 87) (C 214 165 87)
  Txt $g '病案首页 / 编码 / 医保结算 / 管理' $f.box $dark 540 812 840 58
  Arrow $g 960 886 960 948 (C 100 132 160)
  Box $g 640 948 640 70 (C 244 234 208) (C 198 162 93)
  Txt $g '病案质控  →  慢病管理  →  AI 增强层' $f.box $dark 660 954 600 56
  SaveCanvas $c; DisposeFonts $f; $dark.Dispose(); $white.Dispose()
}

$base = 'F:\AIcoding\SKILLS\post-to-wechat\2026-04-08\imgs'
DrawCover (Join-Path $base 'cover.png')
DrawFlow (Join-Path $base '01-patient-flow.png')
DrawQC (Join-Path $base '02-qc-and-ai-layer.png')
DrawBase (Join-Path $base '03-base-and-capability.png')
DrawMini (Join-Path $base '04-min-map.png')
Write-Output 'done'

