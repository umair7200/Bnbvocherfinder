
export interface VoucherCode {
  code: string;
  description: string;
  sourceLabel: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface SearchResult {
  text: string;
  sources: GroundingSource[];
  vouchers: VoucherCode[];
}
