// Financial & ERP Ratio Calculators for ERPForge
export class FinancialMath {
  public static calculateCurrentRatio(currentAssets: number, currentLiabilities: number): number {
    if (currentLiabilities === 0) return 0;
    return Number((currentAssets / currentLiabilities).toFixed(2));
  }

  public static calculateQuickRatio(currentAssets: number, inventoryValue: number, currentLiabilities: number): number {
    if (currentLiabilities === 0) return 0;
    return Number(((currentAssets - inventoryValue) / currentLiabilities).toFixed(2));
  }

  public static calculateROCE(operatingProfit: number, capitalEmployed: number): number {
    if (capitalEmployed === 0) return 0;
    return Number(((operatingProfit / capitalEmployed) * 100).toFixed(1));
  }

  public static calculateFIFOValuation(layers: { quantity: number; unitCost: number }[]): number {
    return layers.reduce((acc, curr) => acc + (curr.quantity * curr.unitCost), 0);
  }
}
