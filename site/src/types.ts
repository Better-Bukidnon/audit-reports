// The shape of public/data/*.json, written by scripts/build-data.mjs.

export type Verdict = 'unmodified' | 'qualified' | 'adverse' | 'disclaimer';
export type FigureKey = 'total_assets' | 'total_liabilities' | 'net_assets_equity' | 'total_revenue' | 'surplus_deficit';
export const FIGURE_KEYS: FigureKey[] = ['total_assets', 'total_liabilities', 'net_assets_equity', 'total_revenue', 'surplus_deficit'];

/** Where in COA's report a figure or quote comes from. */
export type Source = {
  /** COA's page for the file: the report's ZIP, or the executive summary PDF. */
  url: string;
  /** The file inside the ZIP; null for the executive summary PDF. */
  file: string | null;
  sha256: string | null;
  part: string;
  item: string;
  /** The page(s) COA's own table of contents gives. */
  pages: string | null;
  /** The real page, for PDFs only. */
  pdfPage: string | null;
};

export type GovernmentMeta = {
  slug: string;
  name: string;
  type: 'Province' | 'City' | 'Municipality';
  district: string | null;
};

export type YearSummary = {
  verdict: Verdict;
  findings: number;
  recsFully: number;
  recsTotal: number;
  disallowances: number | null;
  suspensions: number | null;
  mainFund: { fund: string; share: number | null; final: number; obligations: number } | null;
  reportUrl: string;
};

export type Correction = {
  date: string;
  year: number;
  slug: string;
  name: string;
  figure: string;
  printed: string;
  corrected: string;
  from: string;
  note: string;
};

export type Index = {
  dataAsOf: string | null;
  years: number[];
  governments: (GovernmentMeta & { years: Record<string, YearSummary> })[];
  corrections: Correction[];
  downloads: { path: string; rows: number }[];
};

export type Figure = {
  label: string;
  value: number;
  printed: string;
  correction: string | null;
  /** COA's figure for this year in its next report, where it differs; the note says why. */
  nextReport: number | null;
  note: string | null;
  source: Source;
};

export type Finding = {
  /** COA's observation number. */
  number: string;
  text: string;
  more: Continuation | null;
  /** Our count of the page it starts on in a Word report, where the count can be checked. */
  pageAbout: number | null;
  source: Source;
};

export type Fund = {
  fund: string;
  fundAsPrinted: string;
  final: number;
  obligations: number;
  share: number | null;
  currentFrom: string;
  note: string | null;
  correction: string | null;
  source: Source;
};

/** A table of COA's, cell by cell as printed. */
export type CoaTable = { head: string[]; rows: string[][] };

/** What a finding's opening paragraph leads into. */
export type Continuation = { paragraphs: { label: string | null; text: string }[]; table: CoaTable | null };

export type NoticeColumn =
  | 'beginning'
  | 'error_in_previous_aar'
  | 'adjusted_beginning'
  | 'issued'
  | 'matured_to_nd'
  | 'settled'
  | 'ending';

/** COA's table of suspensions, disallowances and charges, for one fund ("all" unless COA splits them). */
export type NoticeTable = { fund: string; columns: NoticeColumn[]; rows: { label: string; cells: string[] }[] };

export type YearRecord = {
  year: number;
  report: { url: string; format: string; bytes: number };
  summary: { url: string; bytes: number } | null;
  verdict: { verdict: Verdict; quote: string; source: Source };
  figures: Record<FigureKey, Figure>;
  priorRecs: {
    total: number;
    fully: number;
    partially: number | null;
    notImplemented: number | null;
    forImplementation: number | null;
    closed: number | null;
    reiterated: number | null;
    statedIn: string;
    quote: string | null;
    table: CoaTable | null;
    /** The quote leads into a list too long to repeat here. */
    continues: boolean;
    correction: string | null;
    note: string | null;
    source: Source;
  };
  findings: {
    count: number;
    numbersAsPrinted: string;
    countNote: string | null;
    numberedAfter: string | null;
    source: Source;
    items: Finding[];
  };
  disallowances: {
    disallowances: number | null;
    suspensions: number | null;
    charges: number | null;
    note: string | null;
    quote: string | null;
    tables: NoticeTable[];
    source: Source;
  };
  budget: Fund[];
};

export type Government = GovernmentMeta & { years: Record<string, YearRecord> };
