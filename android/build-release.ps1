[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$KeystorePath,

    [Parameter(Mandatory = $true)]
    [string]$KeyAlias
)

$ErrorActionPreference = "Stop"
$fullKeystorePath = [System.IO.Path]::GetFullPath($KeystorePath)
if (-not (Test-Path -LiteralPath $fullKeystorePath -PathType Leaf)) {
    throw "Keystore not found: $fullKeystorePath"
}

$storePassword = Read-Host "Keystore password" -AsSecureString
$keyPassword = Read-Host "Key password" -AsSecureString
$storeCredential = New-Object System.Net.NetworkCredential("", $storePassword)
$keyCredential = New-Object System.Net.NetworkCredential("", $keyPassword)

$environmentNames = @(
    "ANDROID_HOME",
    "VANTEX_RELEASE_STORE_FILE",
    "VANTEX_RELEASE_STORE_PASSWORD",
    "VANTEX_RELEASE_KEY_ALIAS",
    "VANTEX_RELEASE_KEY_PASSWORD"
)
$previousEnvironment = @{}
foreach ($name in $environmentNames) {
    $previousEnvironment[$name] = [System.Environment]::GetEnvironmentVariable(
        $name,
        [System.EnvironmentVariableTarget]::Process
    )
}

try {
    if (-not $env:ANDROID_HOME) {
        $defaultSdkPath = Join-Path $env:LOCALAPPDATA "Android\Sdk"
        if (Test-Path -LiteralPath $defaultSdkPath -PathType Container) {
            $env:ANDROID_HOME = $defaultSdkPath
        }
    }
    $env:VANTEX_RELEASE_STORE_FILE = $fullKeystorePath
    $env:VANTEX_RELEASE_STORE_PASSWORD = $storeCredential.Password
    $env:VANTEX_RELEASE_KEY_ALIAS = $KeyAlias
    $env:VANTEX_RELEASE_KEY_PASSWORD = $keyCredential.Password

    Push-Location $PSScriptRoot
    try {
        & .\gradlew.bat assembleRelease
        if ($LASTEXITCODE -ne 0) {
            throw "Gradle release build failed with exit code $LASTEXITCODE."
        }
    } finally {
        Pop-Location
    }

    Write-Output "Release APK: $(Join-Path $PSScriptRoot 'app\build\distributions\release\Vantex AI Scalper Bot.apk')"
} finally {
    foreach ($name in $environmentNames) {
        [System.Environment]::SetEnvironmentVariable(
            $name,
            $previousEnvironment[$name],
            [System.EnvironmentVariableTarget]::Process
        )
    }
}
