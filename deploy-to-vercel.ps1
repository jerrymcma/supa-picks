# Supa Picks - Vercel Deployment Script
# Run this script to deploy to Vercel

Write-Host "🚀 Supa Picks - Vercel Deployment" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

# Check if we're in the right directory
if (!(Test-Path "package.json")) {
    Write-Host "❌ Error: package.json not found. Please run this script from the winpicks-web directory." -ForegroundColor Red
    exit 1
}

# Check if Vercel CLI is installed
Write-Host "Checking Vercel CLI..." -ForegroundColor Yellow
try {
    $vercelVersion = vercel --version
    Write-Host "✅ Vercel CLI is installed (version $vercelVersion)" -ForegroundColor Green
} catch {
    Write-Host "❌ Vercel CLI not found. Installing..." -ForegroundColor Yellow
    npm install -g vercel
    Write-Host "✅ Vercel CLI installed" -ForegroundColor Green
}

Write-Host ""

# Check environment variables
Write-Host "Checking environment variables..." -ForegroundColor Yellow
$envFile = ".env.local"
if (Test-Path $envFile) {
    $envContent = Get-Content $envFile
    
    $requiredVars = @(
        "NEXT_PUBLIC_SUPABASE_URL",
        "NEXT_PUBLIC_SUPABASE_ANON_KEY",
        "GEMINI_API_KEY",
        "WINPICKS_INTERNAL_API_KEY"
    )
    
    $missing = @()
    foreach ($var in $requiredVars) {
        $found = $envContent | Select-String -Pattern "^$var=(?!your_|.*_here)"
        if (!$found) {
            $missing += $var
        }
    }
    
    if ($missing.Count -gt 0) {
        Write-Host "⚠️  Warning: The following variables need to be configured in Vercel:" -ForegroundColor Yellow
        foreach ($var in $missing) {
            Write-Host "   - $var" -ForegroundColor Yellow
        }
    } else {
        Write-Host "✅ Core environment variables are configured locally" -ForegroundColor Green
    }
} else {
    Write-Host "⚠️  Warning: .env.local file not found" -ForegroundColor Yellow
}

Write-Host ""

# Check if user is logged in to Vercel
Write-Host "Checking Vercel authentication..." -ForegroundColor Yellow
try {
    $whoami = vercel whoami 2>&1
    if ($whoami -match "Error") {
        Write-Host "❌ Not logged in to Vercel. Please login first:" -ForegroundColor Red
        Write-Host "   Run: vercel login" -ForegroundColor Cyan
        exit 1
    } else {
        Write-Host "✅ Logged in to Vercel as: $whoami" -ForegroundColor Green
    }
} catch {
    Write-Host "❌ Not logged in to Vercel. Please login first:" -ForegroundColor Red
    Write-Host "   Run: vercel login" -ForegroundColor Cyan
    exit 1
}

Write-Host ""

# Run build test
Write-Host "Testing build..." -ForegroundColor Yellow
Write-Host "Running: npm run build" -ForegroundColor Gray
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed! Please fix the errors before deploying." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Build successful" -ForegroundColor Green
Write-Host ""

# Ask for confirmation
Write-Host "Ready to deploy to Vercel!" -ForegroundColor Cyan
Write-Host ""
Write-Host "⚠️  IMPORTANT: Make sure you've added these environment variables in Vercel Dashboard:" -ForegroundColor Yellow
Write-Host "   1. NEXT_PUBLIC_APP_URL" -ForegroundColor White
Write-Host "   2. NEXT_PUBLIC_APP_NAME" -ForegroundColor White
Write-Host "   3. NEXT_PUBLIC_SUPABASE_URL" -ForegroundColor White
Write-Host "   4. NEXT_PUBLIC_SUPABASE_ANON_KEY" -ForegroundColor White
Write-Host "   5. SUPABASE_SERVICE_ROLE_KEY" -ForegroundColor White
Write-Host "   6. NEXTAUTH_URL" -ForegroundColor White
Write-Host "   7. NEXTAUTH_SECRET" -ForegroundColor White
Write-Host "   8. GEMINI_API_KEY" -ForegroundColor White
Write-Host "   9. WINPICKS_INTERNAL_API_KEY" -ForegroundColor White
Write-Host "   10. Stripe variables (if using payments)" -ForegroundColor White
Write-Host ""

$confirm = Read-Host "Deploy to production? (y/N)"

if ($confirm -eq 'y' -or $confirm -eq 'Y') {
    Write-Host ""
    Write-Host "🚀 Deploying to Vercel..." -ForegroundColor Cyan
    vercel --prod
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Deployment successful!" -ForegroundColor Green
        Write-Host ""
        Write-Host "Next steps:" -ForegroundColor Cyan
        Write-Host "1. Visit your Vercel URL to test the deployment" -ForegroundColor White
        Write-Host "2. Update WINPICKS_API_BASE_URL in local.properties to point to your Vercel URL" -ForegroundColor White
        Write-Host "3. Configure Stripe webhook if using payments" -ForegroundColor White
        Write-Host "4. Test authentication and picks generation" -ForegroundColor White
    } else {
        Write-Host ""
        Write-Host "❌ Deployment failed. Check the error messages above." -ForegroundColor Red
    }
} else {
    Write-Host "Deployment cancelled." -ForegroundColor Yellow
}
