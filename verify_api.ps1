$ErrorActionPreference = "Stop"

# 1. Create Expense
Write-Host "Creating Expense..."
$uri = "http://localhost:3000/api/expenses"
$boundary = [System.Guid]::NewGuid().ToString() 
$LF = "`r`n"

$bodyLines = ( 
    "--$boundary",
    "Content-Disposition: form-data; name=`"date`"$LF",
    "2024-02-14",
    "--$boundary",
    "Content-Disposition: form-data; name=`"payee`"$LF",
    "PowerShellTest",
    "--$boundary",
    "Content-Disposition: form-data; name=`"amount`"$LF",
    "50000",
    "--$boundary", 
    "Content-Disposition: form-data; name=`"description`"$LF",
    "PowerShell Verification",
    "--$boundary--$LF" 
) -join $LF

$response = Invoke-RestMethod -Uri $uri -Method Post -ContentType "multipart/form-data; boundary=$boundary" -Body $bodyLines
$expenseId = $response.id
Write-Host "Created Expense ID: $expenseId"

# 2. Verify creation
$getUri = "http://localhost:3000/api/expenses/$expenseId"
$expense = Invoke-RestMethod -Uri $getUri -Method Get
if ($expense.payee -eq "PowerShellTest") { Write-Host "Verified Creation: OK" } else { Write-Error "Verification Failed"; exit 1 }

# 3. Approve Step 1 (Sangmu)
Write-Host "Approving Step 1..."
$approveUri = "http://localhost:3000/api/expenses/$expenseId/approve"
$approveBody = @{
    action = "approve"
    step = 1
} | ConvertTo-Json

$approvedExpense = Invoke-RestMethod -Uri $approveUri -Method Patch -ContentType "application/json" -Body $approveBody
$step1 = $approvedExpense.approvals | Where-Object { $_.step -eq 1 }

if ($step1.status -eq "APPROVED" -and $step1.actedAt) { 
    Write-Host "Step 1 Approved: OK (Timestamp: $($step1.actedAt))" 
} else { 
    Write-Error "Step 1 Approval Failed"
    exit 1
}

Write-Host "All Verify Steps Passed!"
