$ErrorActionPreference = "Stop"

function Test-Command ($command) {
    return $null -ne (Get-Command $command -ErrorAction SilentlyContinue)
}

Write-Host "=== Diagnostic Run ==="
Write-Host "1. Checking Java Version..."
# Auto-Kill previous process on port 8080
$Port = 8080
$TcpConn = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue
if ($TcpConn) {
    $ProcId = $TcpConn.OwningProcess
    Write-Host "Releasing port $Port (Process ID: $ProcId)..." -ForegroundColor Yellow
    Stop-Process -Id $ProcId -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 1
}
try {
    java -version
}
catch {
    Write-Error "Java is not installed or not in PATH. Please install Java 17+."
    exit 1
}

Write-Host "`n2. Finding Maven..."
$MavenCmd = "mvn"

# Check User Provided Path
$UserMavenPath = "C:\Program Files\Apache\Maven"
if (Test-Path $UserMavenPath) {
    $SubBin = Join-Path $UserMavenPath "bin\mvn.cmd"
    if (Test-Path $SubBin) {
        $MavenCmd = $SubBin
    }
    else {
        # Search subfolders
        $SubDirs = Get-ChildItem -Path $UserMavenPath -Directory
        foreach ($Dir in $SubDirs) {
            $CheckBin = Join-Path $Dir.FullName "bin\mvn.cmd"
            if (Test-Path $CheckBin) {
                $MavenCmd = $CheckBin
                break
            }
        }
    }
}

if (-not (Test-Command "mvn") -and $MavenCmd -eq "mvn") {
    # Fallback to local
    $MavenVer = "3.9.6"
    $MavenDir = "apache-maven-$MavenVer"
    $MavenCmd = "$PSScriptRoot\$MavenDir\bin\mvn.cmd"
    if (-not (Test-Path $MavenCmd)) {
        Write-Host "Downloading Maven..."
        $MavenUrl = "https://dlcdn.apache.org/maven/maven-3/$MavenVer/binaries/apache-maven-$MavenVer-bin.zip"
        Invoke-WebRequest -Uri $MavenUrl -OutFile "maven.zip"
        Expand-Archive -Path "maven.zip" -DestinationPath "." -Force
        Remove-Item "maven.zip"
    }
}

Write-Host "Using Maven: $MavenCmd"

Write-Host "`n3. Building Project (Skipping Tests)..."
& $MavenCmd clean package -DskipTests | Out-File -FilePath "build_log.txt" -Encoding utf8
if ($LASTEXITCODE -ne 0) {
    Write-Error "Build Failed! Check the error output above."
    exit $LASTEXITCODE
}

Write-Host "`n4. Build Success! Starting Application..."
$JarFile = "target/portfolio-0.0.1-SNAPSHOT.jar"
if (Test-Path $JarFile) {
    java -jar $JarFile
}
else {
    Write-Error "JAR file not found at $JarFile"
}
