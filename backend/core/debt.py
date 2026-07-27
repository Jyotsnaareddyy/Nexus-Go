def calculate_technical_debt(complexity_score: float, loc: int, churn_data: dict) -> dict:
    """Calculates technical debt mathematically based on complexity and file churn."""
    
    # Base debt on LOC and complexity
    # Assuming 1 loc = 0.01 hours of tech debt baseline.
    base_debt_hours = (loc * 0.01) * (1 + (complexity_score * 0.1))
    
    # Churn multiplier (highly modified files increase debt risk)
    total_churn = sum(churn_data.values()) if churn_data else 0
    churn_multiplier = 1.0 + (total_churn * 0.02)
    
    total_debt_hours = base_debt_hours * churn_multiplier
    
    # Severity categorization
    if total_debt_hours < 10:
        severity = "Low"
    elif total_debt_hours < 40:
        severity = "Moderate"
    elif total_debt_hours < 100:
        severity = "High"
    else:
        severity = "Critical"
        
    # Top risk file
    top_risk_file = max(churn_data, key=churn_data.get) if churn_data else "Unknown"
    
    return {
        "debt_hours": round(total_debt_hours, 1),
        "severity": severity,
        "top_risk_module": top_risk_file
    }

def predict_repository_risk(debt_severity: str, total_commits: int) -> dict:
    """Predicts risk of bugs based on debt severity and commit frequency."""
    
    risk_percentage = 15 # baseline
    
    if debt_severity == "Moderate": risk_percentage += 20
    elif debt_severity == "High": risk_percentage += 45
    elif debt_severity == "Critical": risk_percentage += 70
        
    if total_commits > 30:
        risk_percentage += 10 # high velocity increases risk of introducing bugs
        
    return {
        "risk_percentage": min(risk_percentage, 99),
        "prediction": "Likely to produce bugs within next release." if risk_percentage > 50 else "Stable for upcoming release."
    }
