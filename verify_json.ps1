$ErrorActionPreference = "Stop"

# 1. Create Expense (JSON)
Write-Host "1. Creating Expense (JSON)..."
$uri = "http://localhost:3000/api/expenses"
$body = @{
    date = "2024-02-14"
    payee = "JSON_TEST"
    amount = "99000"
    description = "JSON Description"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri $uri -Method Post -ContentType "application/json" -Body $body
$expenseId = $response.id
Write-Host "   -> Created Expense ID: $expenseId"

# 2. Approve Step 1 (Sangmu)
Write-Host "2. Approving Step 1 (Sangmu)..."
$approveUri = "http://localhost:3000/api/expenses/$expenseId/approve"
$step1Body = @{ action = "approve"; step = 1 } | ConvertTo-Json
$res1 = Invoke-RestMethod -Uri $approveUri -Method Patch -ContentType "application/json" -Body $step1Body

$s1 = $res1.approvals | Where-Object { $_.step -eq 1 }
if ($s1.status -eq "APPROVED" -and $s1.actedAt) {
    Write-Host "   -> Step 1 Approved Checked. Timestamp: $($s1.actedAt)"
} else {
    Write-Error "Step 1 Failed"
}

# 3. Approve Step 2 (Jeonmu)
Write-Host "3. Approving Step 2 (Jeonmu)..."
$step2Body = @{ action = "approve"; step = 2 } | ConvertTo-Json
$res2 = Invoke-RestMethod -Uri $approveUri -Method Patch -ContentType "application/json" -Body $step2Body

$s2 = $res2.approvals | Where-Object { $_.step -eq 2 }
if ($s2.status -eq "APPROVED" -and $s2.actedAt) {
    Write-Host "   -> Step 2 Approved Checked. Timestamp: $($s2.actedAt)"
} else {
    Write-Error "Step 2 Failed"
}

# 4. Approve Step 3 (Sajang)
Write-Host "4. Approving Step 3 (Sajang - Final)..."
$step3Body = @{ action = "approve"; step = 3 } | ConvertTo-Json
$res3 = Invoke-RestMethod -Uri $approveUri -Method Patch -ContentType "application/json" -Body $step3Body

$s3 = $res3.approvals | Where-Object { $_.step -eq 3 }
if ($s3.status -eq "APPROVED" -and $res3.status -eq "APPROVED") {
    Write-Host "   -> Step 3 Approved & Final Status APPROVED. Timestamp: $($s3.actedAt)"
} else {
    Write-Error "Step 3 Failed"
}

Write-Host "ALL TESTS PASSED!"
