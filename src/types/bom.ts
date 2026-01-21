export type SupplierRate = number | null;

export type BomRow = {
  itemCode: string;
  material: string;
  quantity: number;
  estimatedRate: number;
  supplierRates: Record<string, SupplierRate>;
};

export type CsvParseResult =
  | { success: true; rows: BomRow[]; supplierHeaders: string[] }
  | { success: false; error: string };
