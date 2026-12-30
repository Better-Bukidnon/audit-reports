// Every visible string, in English, Filipino and Cebuano.
// `{name}` is filled in by t(key, { name }).
//
// FIL and CEB are first drafts. Have a native speaker review them before launch.
// COA's own words (opinions, findings, notes taken from the reports) are quoted in English,
// as COA wrote them, and so are the data notes in the CSVs.

const en = {
  // Chrome
  skip: 'Skip to main content',
  langLabel: 'Language',
  themeLabel: 'Light or dark',
  theme_light: 'Light',
  theme_dark: 'Dark',
  topBudget: 'Budget portal',
  topInfra: 'Infrastructure',
  kicker: 'Province of Bukidnon · Commission on Audit',
  title: 'Audit Reports',
  reportsFrom: 'Reports from',
  coaName: 'COA',
  coaSub: 'Annual Audit Reports',
  navLabel: 'Sections',
  navGovernments: 'Governments',
  navCompare: 'Compare',
  navAbout: 'About the audits',
  navData: 'Data and corrections',
  footSource: 'Source: Commission on Audit, Annual Audit Reports, CY {from}–{to}',
  footAsOf: 'Data as of {date}',
  footSite: 'This site',
  footRunBy: 'Run by',
  footAlso: 'Also from Better Bukidnon',
  footReports: 'The reports',
  footHelp: 'Help out',
  footDisclaimer:
    'Volunteer civic project. Not an official government website, and not affiliated with the Commission on Audit.',

  // Notice to accept on the first visit
  noticeH: 'Before you read the data',
  noticeSource:
    'The data on this site comes from the Annual Audit Reports of the Commission on Audit (COA). Better Bukidnon, a volunteer project, only collected and interpreted it. This is not a COA website.',
  noticeReport: 'Found a mistake? Email {email}.',
  noticeAccept: 'I understand and accept',

  // The AI note (first-visit notice and footer) and the Disclaimer page
  aiH: 'AI-assisted analysis.',
  aiNote:
    "The figures and quotes on this site were pulled from COA's reports, and its text and translations drafted, with {models}, with human oversight. They may contain errors, misread figures or outdated data. Always check the official COA report before citing.",
  aiMore: 'Read the full disclaimer',
  disclaimerTitle: 'Disclaimer',
  disclaimerLede: "An independent reading of COA's audit reports, not an official government record.",
  discWhoH: 'Not a government website',
  discWhoP:
    'This site is run by Better Bukidnon, a volunteer civic project. It is not affiliated with the Commission on Audit, and it does not speak for COA, any local government or any official.',
  discSourceH: 'Where the data comes from',
  discSourceP1:
    "The figures and quotes come from COA's Annual Audit Reports and executive summaries for the Province of Bukidnon, its cities and its municipalities, CY {from}–{to}. Each one links to its report and says where in it.",
  discSourceP2: "Where this site differs from COA's report, COA's report is the one to follow.",
  discOursH: 'What is our interpretation',
  discOursP:
    "Better Bukidnon chose what to show, counted the findings, worked out the percentages and wrote the explanations. In a few places COA's report prints a figure that the same report shows is wrong. There we show the corrected figure, with what COA printed and the reason.",
  discOursLink: 'See the corrections and download the data',
  discAiH: 'AI-assisted, with human oversight',
  discNoAccuseH: 'No accusations of wrongdoing',
  discNoAccuseP1:
    "Nothing on this site accuses any person, office or government of a crime, corruption or any other wrongdoing. Please don't read it or share it that way.",
  discNoAccuseP2:
    'A finding is what COA observed in an audit. A finding, a disallowance or a qualified opinion is not proof of wrongdoing, and some may have been answered, settled or appealed since the report came out.',
  discLangH: 'Translations',
  discLangP:
    "The Filipino and Cebuano text is a first draft and may contain mistakes. COA's own words are quoted in English, as COA wrote them.",

  // Shared
  loading: 'Loading…',
  loadError: "The data didn't load. Check your connection and reload the page.",
  notGiven: "The report doesn't give this figure.",
  cy: 'CY {year}',
  verdict_unmodified: 'Unmodified',
  verdict_qualified: 'Qualified',
  verdict_adverse: 'Adverse',
  verdict_disclaimer: 'Disclaimer',
  verdictExplain_unmodified: 'COA found the financial statements fairly presented.',
  verdictExplain_qualified:
    'COA found the financial statements fairly presented, except for the matters it describes in the report.',
  verdictExplain_adverse: 'COA found the financial statements not fairly presented.',
  verdictExplain_disclaimer: 'COA could not get enough evidence to form an opinion on the financial statements.',
  type_Province: 'Province',
  type_City: 'City',
  type_Municipality: 'Municipality',
  district: '{ord} District',
  sourceLabel: 'Source',
  sourceReport: 'CY {year} report',
  sourceSummary: 'CY {year} executive summary',
  pageOne: 'p. {p}',
  pageMany: 'pp. {p}',
  pagePdf: 'PDF p. {p}',
  sourceTitle: "COA's page for this file, on coa.gov.ph",
  reportError: 'Report an error',
  reportErrorSubject: 'Audit Reports: error in {name} CY {year}, {what}',
  coaWords: "COA's words",
  corrected: 'Corrected',
  note: 'Note',
  ourArithmetic: 'our arithmetic',
  ofTotal: '{n} of {total}',

  // Home
  homeLede:
    "What the Commission on Audit (COA) found when it audited the Province of Bukidnon, its 2 cities and its 20 municipalities: COA's verdict on each government's books, its findings, and whether past recommendations were acted on. Every figure links to the COA report it came from.",
  statGovernments: 'Governments audited',
  statReports: 'Reports read',
  statReportsSub: 'CY {from}–{to}',
  statFindings: 'Findings, CY {year}',
  statFindingsSub: 'in all {n} reports',
  statQualified: 'Qualified opinions, CY {year}',
  findTown: 'Find your town',
  findTownPh: 'Type a city or town…',
  noMatch: 'No government matches “{q}”.',
  group_Province: 'Province',
  group_City: 'Cities',
  group_Municipality: 'Municipalities',
  cardFindings: '{n} findings',
  cardRecs: '{fully} of {total} past recommendations fully implemented',
  homeLegend: "Each government is marked with COA's verdict in its CY {year} report.",
  homeVerdictNote: "A verdict is COA's opinion on the financial statements, not a grade.",
  whatVerdictsMean: 'What the verdicts mean',

  // Government page
  govLede: 'What COA found in its Annual Audit Reports on {name}, CY {from} to CY {to}.',
  govReports: "COA's reports",
  govReport: 'Report',
  govSummary: 'Executive summary',
  govGlance: 'CY {year} at a glance',
  statVerdict: "COA's verdict",
  statFindingsGov: 'Findings',
  statRecs: 'Past recommendations fully implemented',
  statDisallowances: 'Disallowances not yet settled',
  govYears: '{n} years side by side',
  govYearsNote: 'Amounts from different years are shown side by side, never added together.',
  rowVerdict: "COA's verdict",
  rowFindings: 'Findings',
  rowRecs: 'Past recommendations fully implemented',
  rowDisallowances: 'Disallowances not yet settled',
  rowSuspensions: 'Suspensions not yet settled',
  rowMainFund: 'General Fund budget obligated',
  combinedFunds: 'General Fund and Special Education Fund together, as COA gives them',
  govStatements: 'Financial statements',
  govStatementsNote: "From the audited statements in Part I of each report, as COA printed them.",
  fig_total_assets: 'Total assets',
  fig_total_liabilities: 'Total liabilities',
  fig_net_assets_equity: 'Net assets / equity',
  fig_total_revenue: 'Total revenue',
  fig_surplus_deficit: 'Surplus (deficit) for the year',
  govDetail: 'One year in detail',
  yearTabs: 'Report year',
  secVerdict: "COA's verdict",
  secFindings: 'Findings',
  findingsCount: '{n} findings in Part II of the report',
  findingsNotProof:
    "A finding is not proof of wrongdoing. It is something COA asked the government to fix, and the report carries management's reply to it. Below is the opening paragraph of each finding, in COA's words. COA's recommendation and management's reply are in the report.",
  findingsNumberedAfter:
    "COA goes on to number {numbers} on notes with no recommendation, such as taxes remitted. Those aren't findings, so they aren't counted.",
  findingNo: 'Observation {n}',
  secRecs: 'Past recommendations',
  recsHeadline: '{fully} of {total} fully implemented',
  recs_partially: 'Partially implemented',
  recs_notImplemented: 'Not implemented',
  recs_forImplementation: 'For implementation',
  recs_closed: 'Closed',
  recs_reiterated: 'Reiterated',
  recsHow:
    "COA's own count, from Part III of the report. What goes into the total differs between reports, so totals aren't strictly comparable.",
  recsFromTable: "Taken from the Total row of Part III's table: this report doesn't sum up in a sentence.",
  recsOurCount: "Our count of Part III's status column: this report has neither a sentence nor a table total.",
  secDisallowances: 'Suspensions, disallowances and charges',
  disIntro: 'Balances not yet settled at December 31, {year}.',
  dis_disallowances: 'Disallowances',
  dis_suspensions: 'Suspensions',
  dis_charges: 'Charges',
  disHelp_disallowances: 'Spending COA ruled improper, to be paid back by the persons liable. Includes amounts under appeal.',
  disHelp_suspensions: 'Payments COA put on hold until missing documents or explanations come in. Not a ruling.',
  disHelp_charges: "Money due to the government that COA found wasn't collected, or was under-collected.",
  secBudget: 'Budget and obligations',
  budgetIntro: "Each fund's final budget for the year, and the obligations made against it.",
  colFund: 'Fund',
  colFinal: 'Final budget',
  colObligations: 'Obligations',
  colShare: 'Obligated',
  budgetShareNote:
    "The share obligated is our arithmetic: obligations divided by the final budget. Money not obligated isn't necessarily saved or wasted.",
  noShare: "Can't be worked out",

  // Compare
  cmpTitle: 'Compare governments',
  cmpLede:
    "All 23 governments side by side for one report year. Click a column heading to sort. The order is only the sort you choose: we don't rank or grade governments.",
  colGovernment: 'Government',
  colVerdict: "COA's verdict",
  colFindings: 'Findings',
  colRecs: 'Past recommendations fully implemented',
  colRecsShare: 'Share',
  colDisallowances: 'Disallowances not yet settled',
  colSuspensions: 'Suspensions not yet settled',
  colMainFund: 'General Fund obligated',
  sortBy: 'Sort by {col}',
  cmpNotes: 'How to read this table',
  cmpNoteRecs:
    "Past recommendations are COA's own counts. The share is our arithmetic, and what goes into COA's total differs between reports, so shares aren't strictly comparable.",
  cmpNoteDash: "A dash means the report doesn't give the figure.",
  cmpNoteFund:
    'General Fund obligated is obligations divided by the final budget for the year, our arithmetic. * marks a report where COA gives the General Fund and the Special Education Fund together, in one statement.',
  cmpDownload: 'Download the data (CSV)',

  // About
  aboutTitle: 'About COA audits',
  aboutLede: "What COA does, what its verdicts and findings mean, and how this site reads its reports.",
  aboutCoaH: 'What COA does',
  aboutCoaP:
    'The Commission on Audit (COA) is the constitutional body that audits how government money is handled. Every year its auditors examine each local government’s books and transactions, and COA publishes an Annual Audit Report (AAR) for each one. The report covers a calendar year (CY) and comes out the year after: the CY 2024 report was published in 2025.',
  aboutVerdictH: "COA's verdict",
  aboutVerdictP1:
    "Each report opens with the auditor's opinion on the government's financial statements. There are four kinds:",
  aboutVerdictP2:
    "The verdict is about whether the books can be relied on. It isn't a finding that anyone did wrong, and it isn't a grade.",
  aboutFindingsH: "What a finding is, and isn't",
  aboutFindingsP1:
    "A finding (COA calls it an observation) is something COA's auditors flagged: a rule not followed, records that don't agree, money not used as the law requires. Each comes with COA's recommendation and, usually, management's reply. A finding is not proof of wrongdoing.",
  aboutFindingsP2:
    "The number of findings isn't a score either. How COA splits what it found into findings differs between audit teams and years, and one finding can hold several issues.",
  aboutFindingsP3:
    "How we count: “14 findings” means 14 numbered observations in Part II of the report, each with its own recommendation. Some reports go on numbering notes that have no recommendation, on taxes remitted for example. We don't count those, and each government's page says which numbers they are.",
  aboutRecsH: 'Past recommendations',
  aboutRecsP:
    "Part III of each report lists the recommendations COA made in earlier years and whether each was carried out. We show COA's own count, such as “17 of 23 fully implemented”. What goes into the total varies: some reports count every earlier recommendation still open, others leave out those repeated in the year's findings. So a total in one report isn't strictly comparable with another.",
  aboutDisH: 'Suspensions, disallowances and charges',
  aboutDisP1:
    'COA keeps a running record of the notices it issues to each government, and every report gives the balance not yet settled at December 31:',
  aboutDisP2:
    "We never add suspensions to disallowances, because a suspension isn't a ruling. Unsettled disallowances include amounts under appeal.",
  aboutBudgetH: 'Budget and obligations',
  aboutBudgetP1:
    'Appropriations are what the local council authorized the government to spend. The final budget includes the supplemental budgets passed during the year. Obligations are what the government committed itself to pay, such as contracts awarded and salaries due: not what it has paid out.',
  aboutBudgetP2:
    "The share obligated is our arithmetic: obligations divided by the final budget. Money not obligated isn't necessarily saved or wasted. Depending on the appropriation, it can lapse, revert, or carry over to the next year.",
  aboutSourcesH: 'Where every figure comes from',
  aboutSourcesP1:
    "Every figure and quote comes from COA's report and links to it, with the part and item it sits in, and the page where COA's table of contents gives one. Findings, opinions and COA's notes are quoted in COA's words, not ours.",
  aboutSourcesP2:
    'Where a report itself shows that a figure it prints is wrong (its own subtotals, sentence, table or appendix), we show the corrected figure with a note, and list the correction on the Data and corrections page.',
  aboutLeaveOutH: 'What we leave out',
  aboutLeaveOutP:
    "No scores, grades or rankings of our own: we show COA's verdict and nothing else. No names of individual employees: COA writes “the Municipal Treasurer”, and so do we. No figures from other sources: everything shown comes from COA's reports.",
  aboutReadH: 'Read a report yourself',
  aboutReadP1:
    'COA posts the reports on coa.gov.ph, under Reports → Annual Audit Reports → Local Government Units. Open the year, then Region X, then Provinces, Cities or Municipalities, then Bukidnon. Most reports come as a Word file inside a ZIP, with a separate executive summary in PDF.',
  aboutReadP2:
    "Part I has the auditor's opinion and the audited financial statements. Part II has the observations and recommendations, with management's replies. Part III has the status of past recommendations.",
  aboutLangH: 'Languages',
  aboutLangP:
    "The Filipino and Cebuano text on this site is a first draft, waiting for review by native speakers. COA's own words are quoted in English, as COA wrote them.",
  aboutFaqCaption: "COA's words, from its FAQs",
  aboutFaqDef: "COA's definition",

  // Data and corrections
  dataTitle: 'Data and corrections',
  dataLede: "Everything on this site comes from the files below, pulled from COA's reports. Download them and check our work.",
  dataDownloadsH: 'Download the data',
  colFile: 'File',
  colWhat: 'What it holds',
  colRows: 'Rows',
  dl_governments: 'The 23 governments: name, type and district',
  dl_verdicts: "COA's verdict and its opinion paragraph, one row per report",
  dl_figures: 'Five headline figures from the audited statements, as printed and as shown',
  'dl_prior-recommendations': 'Past recommendations: COA’s total and each status, with its sentence',
  dl_findings: 'Each finding: COA’s number and its opening paragraph',
  'dl_finding-counts': 'The number of findings per report, and numbers COA prints after them',
  dl_disallowances: 'Unsettled suspensions, disallowances and charges, one row per report',
  'dl_disallowance-tables': 'COA’s table of notices, row by row, for each report cited',
  dl_appropriations: 'Each fund’s final budget, obligations and share obligated',
  'dl_appropriation-tables': 'COA’s budget statement, row by row',
  dl_checks: 'Every check run on the data, and its result',
  dl_corrections: 'Corrections: what COA printed and what we show',
  dl_errata: 'Errata COA issued with a report',
  'dl_appendix-notes': 'Notes where a report’s appendix gives other obligations than its budget statement',
  'dl_pdf-reports': 'Records read by hand from the one report that is a PDF (Valencia CY 2023)',
  dl_sources: 'Every COA file downloaded for CY {year}, with its COA page and SHA-256',
  dataSourcesP:
    "COA's files themselves (ZIP, Word and PDF) aren't hosted here. The source lists give each file's COA page and SHA-256 checksum, so anyone can download the same file from COA and check it.",
  dataCorrectionsH: 'Corrections',
  dataCorrectionsP:
    'Nothing changes silently. Where a report itself shows that a figure it prints is wrong, we show the corrected figure with a note, and list the correction here with its date and reason. We list our own mistakes here too.',
  colDate: 'Date',
  colReport: 'Report',
  colFigure: 'Figure',
  colPrinted: 'COA printed',
  colShown: 'We show',
  colWhy: 'Why',
  corr_total_liabilities: 'Total liabilities',
  corr_prior_recommendations_total: 'Past recommendations, total',
  corr_prior_recommendations_fully_implemented: 'Past recommendations fully implemented',
  corr_prior_recommendations_not_implemented: 'Past recommendations not implemented',
  corr_prior_recommendations_closed: 'Past recommendations closed',
  corr_prior_recommendations_reiterated: 'Past recommendations reiterated',
  corr_obligations_general_fund: 'Obligations, General Fund',
  corr_obligations_special_education_fund: 'Obligations, Special Education Fund',
  corr_finding: 'Finding {n}, end of the quote',
  dataErrorH: 'Report an error',
  dataErrorP:
    'Found something wrong? Email {email} with the government, the year and the figure. Every section of a government’s page has a link that starts the email for you.',

  // Not found
  notFoundTitle: 'Page not found',
  notFoundP: "There's nothing at this address.",
  notFoundHome: 'Go to the list of governments',
};

export type Key = keyof typeof en;
type Strings = Record<Key, string>;

const fil: Strings = {
  skip: 'Lumaktaw sa pangunahing nilalaman',
  langLabel: 'Wika',
  themeLabel: 'Maliwanag o madilim',
  theme_light: 'Maliwanag',
  theme_dark: 'Madilim',
  topBudget: 'Portal ng badyet',
  topInfra: 'Imprastraktura',
  kicker: 'Lalawigan ng Bukidnon · Commission on Audit',
  title: 'Mga Ulat ng Audit',
  reportsFrom: 'Mga ulat mula sa',
  coaName: 'COA',
  coaSub: 'Annual Audit Reports',
  navLabel: 'Mga seksyon',
  navGovernments: 'Mga pamahalaan',
  navCompare: 'Paghambingin',
  navAbout: 'Tungkol sa mga audit',
  navData: 'Datos at mga pagwawasto',
  footSource: 'Pinagmulan: Commission on Audit, Annual Audit Reports, CY {from}–{to}',
  footAsOf: 'Datos hanggang {date}',
  footSite: 'Ang site na ito',
  footRunBy: 'Pinapatakbo ng',
  footAlso: 'Mula rin sa Better Bukidnon',
  footReports: 'Ang mga ulat',
  footHelp: 'Tumulong',
  footDisclaimer:
    'Proyektong sibiko ng mga boluntaryo. Hindi opisyal na website ng gobyerno, at walang kaugnayan sa Commission on Audit.',

  // Notice to accept on the first visit
  noticeH: 'Bago ninyo basahin ang datos',
  noticeSource:
    'Ang datos sa site na ito ay mula sa Annual Audit Reports ng Commission on Audit (COA). Tinipon at binigyang-kahulugan lamang ito ng Better Bukidnon, isang proyekto ng mga boluntaryo. Hindi ito website ng COA.',
  noticeReport: 'May nakitang mali? Mag-email sa {email}.',
  noticeAccept: 'Nauunawaan at tinatanggap ko',

  // The AI note (first-visit notice and footer) and the Disclaimer page
  aiH: 'Pagsusuring tinulungan ng AI.',
  aiNote:
    'Ang mga numero at sipi sa site na ito ay kinuha sa mga ulat ng COA, at ang teksto at mga salin nito ay binalangkas, sa tulong ng {models}, nang may pangangasiwa ng tao. Maaaring may mga mali, maling nabasang numero o lumang datos. Laging tingnan ang opisyal na ulat ng COA bago ito banggitin.',
  aiMore: 'Basahin ang buong disclaimer',
  disclaimerTitle: 'Disclaimer',
  disclaimerLede: 'Isang malayang pagbasa sa mga ulat ng COA, hindi opisyal na rekord ng pamahalaan.',
  discWhoH: 'Hindi website ng pamahalaan',
  discWhoP:
    'Ang site na ito ay pinatatakbo ng Better Bukidnon, isang sibikong proyekto ng mga boluntaryo. Wala itong kaugnayan sa Commission on Audit, at hindi ito nagsasalita para sa COA, sa alinmang lokal na pamahalaan o sinumang opisyal.',
  discSourceH: 'Saan galing ang datos',
  discSourceP1:
    'Ang mga numero at sipi ay mula sa Annual Audit Reports at executive summary ng COA para sa Lalawigan ng Bukidnon, mga lungsod at mga bayan nito, CY {from}–{to}. May link ang bawat isa sa ulat nito at nakasaad kung saang bahagi ito makikita.',
  discSourceP2: 'Kung may pagkakaiba ang site na ito at ang ulat ng COA, ang ulat ng COA ang dapat sundin.',
  discOursH: 'Alin ang aming interpretasyon',
  discOursP:
    'Ang Better Bukidnon ang pumili ng ipapakita, nagbilang ng mga finding, nagkuwenta ng mga porsiyento at sumulat ng mga paliwanag. Sa ilang lugar, may numerong nakalimbag sa ulat ng COA na ipinapakita ng ulat ding iyon na mali. Doon, ang itinamang numero ang ipinapakita namin, kasama ang inilimbag ng COA at ang dahilan.',
  discOursLink: 'Tingnan ang mga pagwawasto at i-download ang datos',
  discAiH: 'Tinulungan ng AI, may pangangasiwa ng tao',
  discNoAccuseH: 'Walang paratang ng katiwalian',
  discNoAccuseP1:
    'Walang anuman sa site na ito ang nagpaparatang ng krimen, katiwalian o anumang maling gawain sa sinumang tao, tanggapan o pamahalaan. Huwag po itong basahin o ibahagi nang ganoon.',
  discNoAccuseP2:
    'Ang finding ay ang napansin ng COA sa audit. Ang finding, disallowance o qualified opinion ay hindi patunay ng maling gawain, at maaaring ang ilan ay nasagot, naayos o naiapela na mula nang lumabas ang ulat.',
  discLangH: 'Mga salin',
  discLangP:
    'Ang tekstong Filipino at Cebuano ay unang borador at maaaring may mga mali. Ang mismong mga salita ng COA ay sinipi sa Ingles, gaya ng pagkakasulat ng COA.',

  loading: 'Naglo-load…',
  loadError: 'Hindi na-load ang datos. Tingnan ang inyong koneksyon at i-reload ang pahina.',
  notGiven: 'Hindi ibinibigay ng ulat ang halagang ito.',
  cy: 'CY {year}',
  verdict_unmodified: 'Unmodified',
  verdict_qualified: 'Qualified',
  verdict_adverse: 'Adverse',
  verdict_disclaimer: 'Disclaimer',
  verdictExplain_unmodified: 'Nakita ng COA na wasto ang paglalahad ng mga financial statement.',
  verdictExplain_qualified:
    'Nakita ng COA na wasto ang paglalahad ng mga financial statement, maliban sa mga bagay na inilarawan nito sa ulat.',
  verdictExplain_adverse: 'Nakita ng COA na hindi wasto ang paglalahad ng mga financial statement.',
  verdictExplain_disclaimer:
    'Hindi nakakuha ang COA ng sapat na ebidensya para makabuo ng opinyon sa mga financial statement.',
  type_Province: 'Lalawigan',
  type_City: 'Lungsod',
  type_Municipality: 'Bayan',
  district: 'Distrito {n}',
  sourceLabel: 'Pinagmulan',
  sourceReport: 'Ulat ng CY {year}',
  sourceSummary: 'Executive summary ng CY {year}',
  pageOne: 'p. {p}',
  pageMany: 'pp. {p}',
  pagePdf: 'PDF p. {p}',
  sourceTitle: 'Ang pahina ng COA para sa file na ito, sa coa.gov.ph',
  reportError: 'Mag-ulat ng mali',
  reportErrorSubject: 'Audit Reports: mali sa {name} CY {year}, {what}',
  coaWords: 'Mga salita ng COA',
  corrected: 'Iwinasto',
  note: 'Paalala',
  ourArithmetic: 'aming kuwenta',
  ofTotal: '{n} sa {total}',

  homeLede:
    'Ang natuklasan ng Commission on Audit (COA) nang i-audit nito ang Lalawigan ng Bukidnon, ang 2 lungsod at 20 bayan nito: ang opinyon ng COA sa libro ng bawat pamahalaan, ang mga natuklasan nito, at kung kumilos ba sila sa mga nakaraang rekomendasyon. Bawat halaga ay may link sa ulat ng COA na pinagmulan nito.',
  statGovernments: 'Mga pamahalaang na-audit',
  statReports: 'Mga ulat na binasa',
  statReportsSub: 'CY {from}–{to}',
  statFindings: 'Mga natuklasan, CY {year}',
  statFindingsSub: 'sa lahat ng {n} ulat',
  statQualified: 'Qualified na opinyon, CY {year}',
  findTown: 'Hanapin ang inyong bayan',
  findTownPh: 'I-type ang lungsod o bayan…',
  noMatch: 'Walang pamahalaang tugma sa “{q}”.',
  group_Province: 'Lalawigan',
  group_City: 'Mga lungsod',
  group_Municipality: 'Mga bayan',
  cardFindings: '{n} natuklasan',
  cardRecs: '{fully} sa {total} nakaraang rekomendasyon ang ganap na naipatupad',
  homeLegend: 'Bawat pamahalaan ay may marka ng opinyon ng COA sa ulat nito para sa CY {year}.',
  homeVerdictNote: 'Ang opinyon ay ang pananaw ng COA sa mga financial statement, hindi marka o grado.',
  whatVerdictsMean: 'Ano ang ibig sabihin ng mga opinyon',

  govLede: 'Ang natuklasan ng COA sa mga Annual Audit Report nito sa {name}, CY {from} hanggang CY {to}.',
  govReports: 'Mga ulat ng COA',
  govReport: 'Ulat',
  govSummary: 'Executive summary',
  govGlance: 'CY {year} sa isang tingin',
  statVerdict: 'Opinyon ng COA',
  statFindingsGov: 'Mga natuklasan',
  statRecs: 'Mga nakaraang rekomendasyong ganap na naipatupad',
  statDisallowances: 'Mga disallowance na hindi pa naaayos',
  govYears: '{n} taon nang magkatabi',
  govYearsNote: 'Magkatabing ipinapakita ang mga halaga mula sa magkakaibang taon, at hindi kailanman pinagsasama.',
  rowVerdict: 'Opinyon ng COA',
  rowFindings: 'Mga natuklasan',
  rowRecs: 'Mga nakaraang rekomendasyong ganap na naipatupad',
  rowDisallowances: 'Mga disallowance na hindi pa naaayos',
  rowSuspensions: 'Mga suspension na hindi pa naaayos',
  rowMainFund: 'Bahagi ng badyet ng General Fund na na-obliga',
  combinedFunds: 'Magkasama ang General Fund at Special Education Fund, gaya ng pagbigay ng COA',
  govStatements: 'Mga financial statement',
  govStatementsNote: 'Mula sa mga na-audit na statement sa Part I ng bawat ulat, ayon sa pagkalimbag ng COA.',
  fig_total_assets: 'Kabuuang ari-arian (assets)',
  fig_total_liabilities: 'Kabuuang pananagutan (liabilities)',
  fig_net_assets_equity: 'Net assets / equity',
  fig_total_revenue: 'Kabuuang kita (revenue)',
  fig_surplus_deficit: 'Surplus (deficit) sa taon',
  govDetail: 'Isang taon nang detalyado',
  yearTabs: 'Taon ng ulat',
  secVerdict: 'Opinyon ng COA',
  secFindings: 'Mga natuklasan',
  findingsCount: '{n} natuklasan sa Part II ng ulat',
  findingsNotProof:
    'Ang natuklasan ay hindi patunay ng pagkakamali o katiwalian. Ito ay bagay na hiniling ng COA na ayusin ng pamahalaan, at nasa ulat ang sagot ng pamunuan dito. Nasa ibaba ang unang talata ng bawat natuklasan, sa mga salita ng COA. Nasa ulat ang rekomendasyon ng COA at ang sagot ng pamunuan.',
  findingsNumberedAfter:
    'Nilalagyan pa ng COA ng numerong {numbers} ang mga talang walang rekomendasyon, gaya ng mga buwis na nai-remit. Hindi ito mga natuklasan, kaya hindi binibilang.',
  findingNo: 'Obserbasyon {n}',
  secRecs: 'Mga nakaraang rekomendasyon',
  recsHeadline: '{fully} sa {total} ang ganap na naipatupad',
  recs_partially: 'Bahagyang naipatupad',
  recs_notImplemented: 'Hindi naipatupad',
  recs_forImplementation: 'Ipatutupad pa',
  recs_closed: 'Isinara',
  recs_reiterated: 'Inulit',
  recsHow:
    'Sariling bilang ng COA, mula sa Part III ng ulat. Iba-iba sa bawat ulat kung ano ang kasama sa kabuuan, kaya hindi eksaktong maihahambing ang mga kabuuan.',
  recsFromTable: 'Kinuha sa Total na hanay ng talahanayan sa Part III: walang pangungusap na nagbubuod sa ulat na ito.',
  recsOurCount:
    'Aming bilang sa kolum ng katayuan sa Part III: walang pangungusap o kabuuan sa talahanayan ang ulat na ito.',
  secDisallowances: 'Mga suspension, disallowance at charge',
  disIntro: 'Mga balanseng hindi pa naaayos hanggang Disyembre 31, {year}.',
  dis_disallowances: 'Mga disallowance',
  dis_suspensions: 'Mga suspension',
  dis_charges: 'Mga charge',
  disHelp_disallowances:
    'Gastos na ipinasya ng COA na hindi wasto, na dapat ibalik ng mga taong mananagot. Kasama ang mga halagang inaapela.',
  disHelp_suspensions:
    'Mga bayad na pinigil ng COA hanggang dumating ang kulang na dokumento o paliwanag. Hindi ito pasya.',
  disHelp_charges: 'Perang dapat matanggap ng pamahalaan na nakita ng COA na hindi nakolekta, o kulang ang nakolekta.',
  secBudget: 'Badyet at obligasyon',
  budgetIntro: 'Ang huling badyet ng bawat pondo para sa taon, at ang mga obligasyong ginawa laban dito.',
  colFund: 'Pondo',
  colFinal: 'Huling badyet',
  colObligations: 'Obligasyon',
  colShare: 'Na-obliga',
  budgetShareNote:
    'Ang bahaging na-obliga ay aming kuwenta: obligasyon na hinati sa huling badyet. Ang perang hindi na-obliga ay hindi nangangahulugang natipid o nasayang.',
  noShare: 'Hindi makuwenta',

  cmpTitle: 'Paghambingin ang mga pamahalaan',
  cmpLede:
    'Lahat ng 23 pamahalaan nang magkatabi para sa isang taon ng ulat. I-click ang pamagat ng kolum para ayusin. Ang pagkakasunod ay ayon lang sa pinili ninyong pag-aayos: hindi kami nagra-ranggo o nagbibigay ng grado sa mga pamahalaan.',
  colGovernment: 'Pamahalaan',
  colVerdict: 'Opinyon ng COA',
  colFindings: 'Natuklasan',
  colRecs: 'Mga nakaraang rekomendasyong ganap na naipatupad',
  colRecsShare: 'Bahagi',
  colDisallowances: 'Disallowance na hindi pa naaayos',
  colSuspensions: 'Suspension na hindi pa naaayos',
  colMainFund: 'Na-obliga sa General Fund',
  sortBy: 'Ayusin ayon sa {col}',
  cmpNotes: 'Paano basahin ang talahanayang ito',
  cmpNoteRecs:
    'Ang mga nakaraang rekomendasyon ay sariling bilang ng COA. Ang bahagi ay aming kuwenta, at iba-iba sa bawat ulat kung ano ang kasama sa kabuuan ng COA, kaya hindi eksaktong maihahambing ang mga bahagi.',
  cmpNoteDash: 'Ang gitling ay nangangahulugang hindi ibinibigay ng ulat ang halaga.',
  cmpNoteFund:
    'Ang na-obliga sa General Fund ay obligasyon na hinati sa huling badyet para sa taon, aming kuwenta. Ang * ay ulat kung saan magkasamang ibinigay ng COA ang General Fund at Special Education Fund, sa iisang statement.',
  cmpDownload: 'I-download ang datos (CSV)',

  aboutTitle: 'Tungkol sa mga audit ng COA',
  aboutLede:
    'Ano ang ginagawa ng COA, ano ang ibig sabihin ng mga opinyon at natuklasan nito, at paano binabasa ng site na ito ang mga ulat nito.',
  aboutCoaH: 'Ano ang ginagawa ng COA',
  aboutCoaP:
    'Ang Commission on Audit (COA) ang konstitusyonal na lupon na nag-o-audit sa paghawak ng pera ng gobyerno. Taon-taon, sinusuri ng mga auditor nito ang mga libro at transaksyon ng bawat lokal na pamahalaan, at naglalathala ang COA ng Annual Audit Report (AAR) para sa bawat isa. Saklaw ng ulat ang isang calendar year (CY) at lumalabas sa sumunod na taon: inilathala noong 2025 ang ulat para sa CY 2024.',
  aboutVerdictH: 'Opinyon ng COA',
  aboutVerdictP1:
    'Nagsisimula ang bawat ulat sa opinyon ng auditor sa mga financial statement ng pamahalaan. May apat na uri:',
  aboutVerdictP2:
    'Ang opinyon ay tungkol sa kung maaasahan ang mga libro. Hindi ito pagpapasya na may gumawa ng mali, at hindi ito grado.',
  aboutFindingsH: 'Ano ang natuklasan, at ano ang hindi',
  aboutFindingsP1:
    'Ang natuklasan (obserbasyon ang tawag ng COA) ay bagay na pinuna ng mga auditor ng COA: patakarang hindi sinunod, mga rekord na hindi nagtutugma, perang hindi ginamit ayon sa hinihingi ng batas. May kasama itong rekomendasyon ng COA at, kadalasan, sagot ng pamunuan. Ang natuklasan ay hindi patunay ng pagkakamali o katiwalian.',
  aboutFindingsP2:
    'Hindi rin marka ang bilang ng mga natuklasan. Iba-iba sa bawat audit team at taon kung paano hinahati ng COA ang nakita nito sa mga natuklasan, at maaaring maglaman ng ilang isyu ang isang natuklasan.',
  aboutFindingsP3:
    'Paano kami nagbibilang: ang “14 natuklasan” ay 14 na may-numerong obserbasyon sa Part II ng ulat, bawat isa ay may sariling rekomendasyon. May mga ulat na nagpapatuloy sa pagnunumero ng mga talang walang rekomendasyon, halimbawa tungkol sa mga buwis na nai-remit. Hindi namin binibilang ang mga iyon, at sinasabi sa pahina ng bawat pamahalaan kung aling mga numero ang mga iyon.',
  aboutRecsH: 'Mga nakaraang rekomendasyon',
  aboutRecsP:
    'Nakalista sa Part III ng bawat ulat ang mga rekomendasyong ibinigay ng COA sa mga nakaraang taon at kung naipatupad ang bawat isa. Ipinapakita namin ang sariling bilang ng COA, gaya ng “17 sa 23 ang ganap na naipatupad”. Iba-iba kung ano ang kasama sa kabuuan: may mga ulat na binibilang ang bawat naunang rekomendasyong bukas pa, at may mga hindi isinasama ang mga inulit sa mga natuklasan ng taon. Kaya hindi eksaktong maihahambing ang kabuuan ng isang ulat sa iba.',
  aboutDisH: 'Mga suspension, disallowance at charge',
  aboutDisP1:
    'May tuloy-tuloy na rekord ang COA ng mga notice na ibinibigay nito sa bawat pamahalaan, at ibinibigay ng bawat ulat ang balanseng hindi pa naaayos hanggang Disyembre 31:',
  aboutDisP2:
    'Hindi namin kailanman idinadagdag ang mga suspension sa mga disallowance, dahil hindi pasya ang suspension. Kasama sa mga disallowance na hindi pa naaayos ang mga halagang inaapela.',
  aboutBudgetH: 'Badyet at obligasyon',
  aboutBudgetP1:
    'Ang appropriation ay ang pinahintulutan ng lokal na sanggunian na gastusin ng pamahalaan. Kasama sa huling badyet ang mga supplemental budget na ipinasa sa loob ng taon. Ang obligasyon ay ang ipinangako ng pamahalaan na babayaran, gaya ng mga kontratang iginawad at mga sahod na dapat bayaran: hindi ang naibayad na nito.',
  aboutBudgetP2:
    'Ang bahaging na-obliga ay aming kuwenta: obligasyon na hinati sa huling badyet. Ang perang hindi na-obliga ay hindi nangangahulugang natipid o nasayang. Depende sa appropriation, maaari itong mag-lapse, bumalik, o madala sa susunod na taon.',
  aboutSourcesH: 'Saan galing ang bawat halaga',
  aboutSourcesP1:
    'Bawat halaga at sipi ay galing sa ulat ng COA at may link dito, kasama ang part at item kung saan ito nakalagay, at ang pahina kung saan ito ibinibigay ng talaan ng nilalaman ng COA. Ang mga natuklasan, opinyon at tala ng COA ay sinipi sa mga salita ng COA, hindi sa amin.',
  aboutSourcesP2:
    'Kung ang ulat mismo ang nagpapakitang mali ang isang halagang nakalimbag dito (sa sarili nitong subtotal, pangungusap, talahanayan o appendix), ipinapakita namin ang iwinastong halaga na may paalala, at inililista ang pagwawasto sa pahinang Datos at mga pagwawasto.',
  aboutLeaveOutH: 'Ang hindi namin isinasama',
  aboutLeaveOutP:
    'Walang sariling marka, grado o ranggo: ang opinyon lang ng COA ang ipinapakita namin. Walang pangalan ng mga indibidwal na empleyado: “the Municipal Treasurer” ang isinusulat ng COA, at ganoon din kami. Walang halaga mula sa ibang pinagmulan: lahat ng ipinapakita ay galing sa mga ulat ng COA.',
  aboutReadH: 'Basahin mismo ang ulat',
  aboutReadP1:
    'Inilalagay ng COA ang mga ulat sa coa.gov.ph, sa Reports → Annual Audit Reports → Local Government Units. Buksan ang taon, saka ang Region X, saka ang Provinces, Cities o Municipalities, saka ang Bukidnon. Karamihan ng ulat ay Word file sa loob ng ZIP, kasama ang hiwalay na executive summary na PDF.',
  aboutReadP2:
    'Nasa Part I ang opinyon ng auditor at ang mga na-audit na financial statement. Nasa Part II ang mga obserbasyon at rekomendasyon, kasama ang mga sagot ng pamunuan. Nasa Part III ang katayuan ng mga nakaraang rekomendasyon.',
  aboutLangH: 'Mga wika',
  aboutLangP:
    'Ang tekstong Filipino at Cebuano sa site na ito ay unang burador, na hinihintay pang suriin ng mga katutubong tagapagsalita. Sinipi sa Ingles ang mga salita ng COA, gaya ng pagkasulat ng COA.',
  aboutFaqCaption: 'Mga salita ng COA, mula sa FAQ nito',
  aboutFaqDef: 'Kahulugan ayon sa COA',

  dataTitle: 'Datos at mga pagwawasto',
  dataLede:
    'Lahat ng nasa site na ito ay galing sa mga file sa ibaba, na hinango sa mga ulat ng COA. I-download ang mga ito at suriin ang aming gawa.',
  dataDownloadsH: 'I-download ang datos',
  colFile: 'File',
  colWhat: 'Laman',
  colRows: 'Hanay',
  dl_governments: 'Ang 23 pamahalaan: pangalan, uri at distrito',
  dl_verdicts: 'Ang opinyon ng COA at ang talata nito, isang hanay bawat ulat',
  dl_figures: 'Limang pangunahing halaga mula sa mga na-audit na statement, ayon sa pagkalimbag at sa pagpapakita',
  'dl_prior-recommendations': 'Mga nakaraang rekomendasyon: ang kabuuan ng COA at bawat katayuan, kasama ang pangungusap nito',
  dl_findings: 'Bawat natuklasan: ang numero ng COA at ang unang talata nito',
  'dl_finding-counts': 'Ang bilang ng natuklasan bawat ulat, at mga numerong inilimbag ng COA pagkatapos ng mga ito',
  dl_disallowances: 'Mga suspension, disallowance at charge na hindi pa naaayos, isang hanay bawat ulat',
  'dl_disallowance-tables': 'Ang talahanayan ng COA ng mga notice, hanay-hanay, para sa bawat ulat na sinipi',
  dl_appropriations: 'Ang huling badyet, obligasyon at bahaging na-obliga ng bawat pondo',
  'dl_appropriation-tables': 'Ang statement ng badyet ng COA, hanay-hanay',
  dl_checks: 'Bawat pagsusuring ginawa sa datos, at ang resulta nito',
  dl_corrections: 'Mga pagwawasto: ang inilimbag ng COA at ang ipinapakita namin',
  dl_errata: 'Errata na inilabas ng COA kasama ng ulat',
  'dl_appendix-notes': 'Mga paalala kung saan iba ang obligasyon sa appendix ng ulat kaysa sa statement ng badyet nito',
  'dl_pdf-reports': 'Mga rekord na binasa nang mano-mano mula sa nag-iisang ulat na PDF (Valencia CY 2023)',
  dl_sources: 'Bawat file ng COA na na-download para sa CY {year}, kasama ang pahina nito sa COA at SHA-256',
  dataSourcesP:
    'Hindi naka-host dito ang mismong mga file ng COA (ZIP, Word at PDF). Ibinibigay ng mga listahan ng pinagmulan ang pahina sa COA at SHA-256 checksum ng bawat file, kaya maaaring i-download ng sinuman ang parehong file mula sa COA at suriin ito.',
  dataCorrectionsH: 'Mga pagwawasto',
  dataCorrectionsP:
    'Walang binabago nang tahimik. Kung ang ulat mismo ang nagpapakitang mali ang isang halagang nakalimbag dito, ipinapakita namin ang iwinastong halaga na may paalala, at inililista rito ang pagwawasto kasama ang petsa at dahilan. Inililista rin namin dito ang sarili naming mga mali.',
  colDate: 'Petsa',
  colReport: 'Ulat',
  colFigure: 'Halaga',
  colPrinted: 'Inilimbag ng COA',
  colShown: 'Ipinapakita namin',
  colWhy: 'Dahilan',
  corr_total_liabilities: 'Kabuuang pananagutan (liabilities)',
  corr_prior_recommendations_total: 'Mga nakaraang rekomendasyon, kabuuan',
  corr_prior_recommendations_fully_implemented: 'Mga nakaraang rekomendasyong ganap na naipatupad',
  corr_prior_recommendations_not_implemented: 'Mga nakaraang rekomendasyong hindi naipatupad',
  corr_prior_recommendations_closed: 'Mga nakaraang rekomendasyong isinara',
  corr_prior_recommendations_reiterated: 'Mga nakaraang rekomendasyong inulit',
  corr_obligations_general_fund: 'Obligasyon, General Fund',
  corr_obligations_special_education_fund: 'Obligasyon, Special Education Fund',
  corr_finding: 'Finding {n}, dulo ng sipi',
  dataErrorH: 'Mag-ulat ng mali',
  dataErrorP:
    'May nakitang mali? Mag-email sa {email} kasama ang pamahalaan, ang taon at ang halaga. May link ang bawat seksyon ng pahina ng isang pamahalaan na magsisimula ng email para sa inyo.',

  notFoundTitle: 'Hindi nakita ang pahina',
  notFoundP: 'Walang laman ang address na ito.',
  notFoundHome: 'Pumunta sa listahan ng mga pamahalaan',
};

const ceb: Strings = {
  skip: 'Laktaw ngadto sa panguna nga sulod',
  langLabel: 'Pinulongan',
  themeLabel: 'Hayag o ngitngit',
  theme_light: 'Hayag',
  theme_dark: 'Ngitngit',
  topBudget: 'Portal sa badyet',
  topInfra: 'Imprastraktura',
  kicker: 'Probinsya sa Bukidnon · Commission on Audit',
  title: 'Mga Report sa Audit',
  reportsFrom: 'Mga report gikan sa',
  coaName: 'COA',
  coaSub: 'Annual Audit Reports',
  navLabel: 'Mga seksyon',
  navGovernments: 'Mga gobyerno',
  navCompare: 'Itandi',
  navAbout: 'Mahitungod sa mga audit',
  navData: 'Datos ug mga pagtul-id',
  footSource: 'Tinubdan: Commission on Audit, Annual Audit Reports, CY {from}–{to}',
  footAsOf: 'Datos hangtod {date}',
  footSite: 'Kini nga site',
  footRunBy: 'Gipadagan sa',
  footAlso: 'Gikan usab sa Better Bukidnon',
  footReports: 'Ang mga report',
  footHelp: 'Tabang',
  footDisclaimer:
    'Proyekto sa mga boluntaryo. Dili opisyal nga website sa gobyerno, ug walay kalabotan sa Commission on Audit.',

  // Notice to accept on the first visit
  noticeH: 'Sa dili pa ninyo basahon ang datos',
  noticeSource:
    'Ang datos niini nga site gikan sa Annual Audit Reports sa Commission on Audit (COA). Gitigom ug gihatagan lang kini og kahulogan sa Better Bukidnon, usa ka proyekto sa mga boluntaryo. Dili kini website sa COA.',
  noticeReport: 'Naa moy nakitang sayop? Pag-email sa {email}.',
  noticeAccept: 'Nakasabot ug midawat ko',

  // The AI note (first-visit notice and footer) and the Disclaimer page
  aiH: 'Pagtuki nga gitabangan sa AI.',
  aiNote:
    'Ang mga numero ug kinutlo niini nga site gikuha gikan sa mga report sa COA, ug ang teksto ug mga hubad niini gi-draft, sa tabang sa {models}, uban sa pagdumala sa tawo. Posibleng adunay mga sayop, sayop nga pagkabasa sa numero o karaan nga datos. Tan-awa kanunay ang opisyal nga report sa COA sa dili pa kini kutloon.',
  aiMore: 'Basaha ang tibuok disclaimer',
  disclaimerTitle: 'Disclaimer',
  disclaimerLede: 'Usa ka independenteng pagbasa sa mga report sa COA, dili opisyal nga rekord sa gobyerno.',
  discWhoH: 'Dili website sa gobyerno',
  discWhoP:
    'Kini nga site gipadagan sa Better Bukidnon, usa ka sibikong proyekto sa mga boluntaryo. Wala kini kalambigitan sa Commission on Audit, ug wala kini magsulti alang sa COA, sa bisan unsang lokal nga gobyerno o bisan kinsang opisyal.',
  discSourceH: 'Asa gikan ang datos',
  discSourceP1:
    'Ang mga numero ug kinutlo gikan sa Annual Audit Reports ug executive summary sa COA para sa Probinsya sa Bukidnon, mga siyudad ug mga lungsod niini, CY {from}–{to}. Ang matag usa naay link sa report ug nag-ingon kung asa kini makita.',
  discSourceP2: 'Kung magkalahi kini nga site ug ang report sa COA, ang report sa COA ang sundon.',
  discOursH: 'Unsa ang among interpretasyon',
  discOursP:
    'Ang Better Bukidnon ang nagpili kung unsay ipakita, nag-ihap sa mga finding, nagkuwenta sa mga porsyento ug nagsulat sa mga pagpasabot. Sa pipila ka dapit, ang report sa COA nag-imprinta og numero nga gipakita sa mao ra nga report nga sayop. Didto, ang gitul-id nga numero ang among gipakita, uban sa giimprinta sa COA ug ang rason.',
  discOursLink: 'Tan-awa ang mga pagtul-id ug i-download ang datos',
  discAiH: 'Gitabangan sa AI, uban sa pagdumala sa tawo',
  discNoAccuseH: 'Walay pasangil og kalapasan',
  discNoAccuseP1:
    'Walay bisan unsa niini nga site nga nagpasangil og krimen, korapsyon o bisan unsang kalapasan sa bisan kinsang tawo, opisina o gobyerno. Palihog ayaw kini basaha o ipaambit sa ingon niana.',
  discNoAccuseP2:
    'Ang finding mao ang namatikdan sa COA sa audit. Ang finding, disallowance o qualified opinion dili pamatuod sa kalapasan, ug ang uban posibleng natubag, nahusay o na-apela na sukad migawas ang report.',
  discLangH: 'Mga hubad',
  discLangP:
    'Ang teksto sa Filipino ug Cebuano unang draft pa ug posibleng adunay mga sayop. Ang kaugalingong pulong sa COA gikutlo sa Ingles, sama sa pagkasulat sa COA.',

  loading: 'Nagkarga…',
  loadError: 'Wala makarga ang datos. Susiha ang inyong koneksyon ug i-reload ang panid.',
  notGiven: 'Wala kini nga numero sa report.',
  cy: 'CY {year}',
  verdict_unmodified: 'Unmodified',
  verdict_qualified: 'Qualified',
  verdict_adverse: 'Adverse',
  verdict_disclaimer: 'Disclaimer',
  verdictExplain_unmodified: 'Nakita sa COA nga husto ang pagpresentar sa mga financial statement.',
  verdictExplain_qualified:
    'Nakita sa COA nga husto ang pagpresentar sa mga financial statement, gawas sa mga butang nga gihulagway niini sa report.',
  verdictExplain_adverse: 'Nakita sa COA nga dili husto ang pagpresentar sa mga financial statement.',
  verdictExplain_disclaimer:
    'Wala makakuha ang COA og igong ebidensya aron makahimo og opinyon sa mga financial statement.',
  type_Province: 'Probinsya',
  type_City: 'Siyudad',
  type_Municipality: 'Lungsod',
  district: 'Distrito {n}',
  sourceLabel: 'Tinubdan',
  sourceReport: 'Report sa CY {year}',
  sourceSummary: 'Executive summary sa CY {year}',
  pageOne: 'p. {p}',
  pageMany: 'pp. {p}',
  pagePdf: 'PDF p. {p}',
  sourceTitle: 'Ang panid sa COA para niini nga file, sa coa.gov.ph',
  reportError: 'I-report ang sayop',
  reportErrorSubject: 'Audit Reports: sayop sa {name} CY {year}, {what}',
  coaWords: 'Mga pulong sa COA',
  corrected: 'Gitul-id',
  note: 'Pahinumdom',
  ourArithmetic: 'among kuwenta',
  ofTotal: '{n} sa {total}',

  homeLede:
    'Ang nakit-an sa Commission on Audit (COA) sa pag-audit niini sa Probinsya sa Bukidnon, sa 2 ka siyudad ug 20 ka lungsod niini: ang opinyon sa COA sa libro sa matag gobyerno, ang mga nakit-an niini, ug kung gilihokan ba ang mga miaging rekomendasyon. Ang matag numero adunay link sa report sa COA nga gigikanan niini.',
  statGovernments: 'Mga gobyerno nga na-audit',
  statReports: 'Mga report nga gibasa',
  statReportsSub: 'CY {from}–{to}',
  statFindings: 'Mga nakit-an, CY {year}',
  statFindingsSub: 'sa tanang {n} ka report',
  statQualified: 'Qualified nga opinyon, CY {year}',
  findTown: 'Pangitaa ang inyong lungsod',
  findTownPh: 'I-type ang siyudad o lungsod…',
  noMatch: 'Walay gobyerno nga mohaum sa “{q}”.',
  group_Province: 'Probinsya',
  group_City: 'Mga siyudad',
  group_Municipality: 'Mga lungsod',
  cardFindings: '{n} ka nakit-an',
  cardRecs: '{fully} sa {total} ka miaging rekomendasyon ang hingpit nga natuman',
  homeLegend: 'Ang matag gobyerno adunay marka sa opinyon sa COA sa report niini para sa CY {year}.',
  homeVerdictNote: 'Ang opinyon mao ang panan-aw sa COA sa mga financial statement, dili grado.',
  whatVerdictsMean: 'Unsa ang kahulogan sa mga opinyon',

  govLede: 'Ang nakit-an sa COA sa mga Annual Audit Report niini sa {name}, CY {from} hangtod CY {to}.',
  govReports: 'Mga report sa COA',
  govReport: 'Report',
  govSummary: 'Executive summary',
  govGlance: 'CY {year} sa usa ka tan-aw',
  statVerdict: 'Opinyon sa COA',
  statFindingsGov: 'Mga nakit-an',
  statRecs: 'Mga miaging rekomendasyon nga hingpit nga natuman',
  statDisallowances: 'Mga disallowance nga wala pa mahusay',
  govYears: '{n} ka tuig nga magtapad',
  govYearsNote: 'Magtapad nga gipakita ang mga kantidad gikan sa lain-laing tuig, ug wala gayod gidugang.',
  rowVerdict: 'Opinyon sa COA',
  rowFindings: 'Mga nakit-an',
  rowRecs: 'Mga miaging rekomendasyon nga hingpit nga natuman',
  rowDisallowances: 'Mga disallowance nga wala pa mahusay',
  rowSuspensions: 'Mga suspension nga wala pa mahusay',
  rowMainFund: 'Bahin sa badyet sa General Fund nga na-obliga',
  combinedFunds: 'Magkauban ang General Fund ug Special Education Fund, sama sa paghatag sa COA',
  govStatements: 'Mga financial statement',
  govStatementsNote: 'Gikan sa na-audit nga mga statement sa Part I sa matag report, sumala sa pagkaimprinta sa COA.',
  fig_total_assets: 'Kinatibuk-ang kabtangan (assets)',
  fig_total_liabilities: 'Kinatibuk-ang utang (liabilities)',
  fig_net_assets_equity: 'Net assets / equity',
  fig_total_revenue: 'Kinatibuk-ang kita (revenue)',
  fig_surplus_deficit: 'Surplus (deficit) sa tuig',
  govDetail: 'Usa ka tuig nga detalyado',
  yearTabs: 'Tuig sa report',
  secVerdict: 'Opinyon sa COA',
  secFindings: 'Mga nakit-an',
  findingsCount: '{n} ka nakit-an sa Part II sa report',
  findingsNotProof:
    'Ang nakit-an dili pamatuod nga adunay sayop nga binuhatan. Butang kini nga gihangyo sa COA nga ayohon sa gobyerno, ug anaa sa report ang tubag sa pangulohan. Sa ubos mao ang unang parapo sa matag nakit-an, sa mga pulong sa COA. Anaa sa report ang rekomendasyon sa COA ug ang tubag sa pangulohan.',
  findingsNumberedAfter:
    'Gibutangan pa sa COA og numero nga {numbers} ang mga nota nga walay rekomendasyon, sama sa mga buhis nga na-remit. Dili kini mga nakit-an, busa wala giihap.',
  findingNo: 'Obserbasyon {n}',
  secRecs: 'Mga miaging rekomendasyon',
  recsHeadline: '{fully} sa {total} ang hingpit nga natuman',
  recs_partially: 'Bahin lang ang natuman',
  recs_notImplemented: 'Wala natuman',
  recs_forImplementation: 'Tumanon pa',
  recs_closed: 'Gisirado',
  recs_reiterated: 'Gisubli',
  recsHow:
    'Kaugalingong ihap sa COA, gikan sa Part III sa report. Lain-lain sa matag report kung unsa ang naapil sa kinatibuk-an, busa dili eksaktong matandi ang mga kinatibuk-an.',
  recsFromTable: 'Gikuha sa Total nga laray sa talaan sa Part III: walay pulong nga nagsumaryo sa kini nga report.',
  recsOurCount: 'Among ihap sa kolum sa kahimtang sa Part III: walay pulong o kinatibuk-an sa talaan kini nga report.',
  secDisallowances: 'Mga suspension, disallowance ug charge',
  disIntro: 'Mga balanse nga wala pa mahusay hangtod Disyembre 31, {year}.',
  dis_disallowances: 'Mga disallowance',
  dis_suspensions: 'Mga suspension',
  dis_charges: 'Mga charge',
  disHelp_disallowances:
    'Gasto nga gihukman sa COA nga dili husto, nga kinahanglang ibalik sa mga tawo nga manubag. Apil ang mga kantidad nga gi-apela.',
  disHelp_suspensions:
    'Mga bayad nga gipugngan sa COA hangtod moabot ang kulang nga dokumento o katin-awan. Dili kini hukom.',
  disHelp_charges: 'Kuwarta nga angay madawat sa gobyerno nga nakit-an sa COA nga wala makolekta, o kulang ang nakolekta.',
  secBudget: 'Badyet ug obligasyon',
  budgetIntro: 'Ang kataposang badyet sa matag pondo para sa tuig, ug ang mga obligasyon nga gihimo batok niini.',
  colFund: 'Pondo',
  colFinal: 'Kataposang badyet',
  colObligations: 'Obligasyon',
  colShare: 'Na-obliga',
  budgetShareNote:
    'Ang bahin nga na-obliga among kuwenta: obligasyon nga gibahin sa kataposang badyet. Ang kuwarta nga wala ma-obliga dili kinahanglan nga natipigan o nausik.',
  noShare: 'Dili makuwenta',

  cmpTitle: 'Itandi ang mga gobyerno',
  cmpLede:
    'Ang tanang 23 ka gobyerno nga magtapad para sa usa ka tuig sa report. I-klik ang ulohan sa kolum aron ihan-ay. Ang han-ay sumala lang sa inyong gipili: dili kami mohatag og ranggo o grado sa mga gobyerno.',
  colGovernment: 'Gobyerno',
  colVerdict: 'Opinyon sa COA',
  colFindings: 'Nakit-an',
  colRecs: 'Mga miaging rekomendasyon nga hingpit nga natuman',
  colRecsShare: 'Bahin',
  colDisallowances: 'Disallowance nga wala pa mahusay',
  colSuspensions: 'Suspension nga wala pa mahusay',
  colMainFund: 'Na-obliga sa General Fund',
  sortBy: 'Ihan-ay sumala sa {col}',
  cmpNotes: 'Unsaon pagbasa niini nga talaan',
  cmpNoteRecs:
    'Ang mga miaging rekomendasyon kaugalingong ihap sa COA. Ang bahin among kuwenta, ug lain-lain sa matag report kung unsa ang naapil sa kinatibuk-an sa COA, busa dili eksaktong matandi ang mga bahin.',
  cmpNoteDash: 'Ang gitling nagpasabot nga wala sa report ang numero.',
  cmpNoteFund:
    'Ang na-obliga sa General Fund mao ang obligasyon nga gibahin sa kataposang badyet para sa tuig, among kuwenta. Ang * report diin gihatag sa COA nga magkauban ang General Fund ug Special Education Fund, sa usa ka statement.',
  cmpDownload: 'I-download ang datos (CSV)',

  aboutTitle: 'Mahitungod sa mga audit sa COA',
  aboutLede:
    'Unsa ang ginabuhat sa COA, unsa ang kahulogan sa mga opinyon ug nakit-an niini, ug unsaon pagbasa niini nga site sa mga report niini.',
  aboutCoaH: 'Unsa ang ginabuhat sa COA',
  aboutCoaP:
    'Ang Commission on Audit (COA) mao ang konstitusyonal nga lawas nga nag-audit kung giunsa pagdumala ang kuwarta sa gobyerno. Matag tuig, gisusi sa mga auditor niini ang mga libro ug transaksyon sa matag lokal nga gobyerno, ug nagpatik ang COA og Annual Audit Report (AAR) para sa matag usa. Ang report naglangkob sa usa ka calendar year (CY) ug mogawas sa sunod nga tuig: gipatik niadtong 2025 ang report para sa CY 2024.',
  aboutVerdictH: 'Opinyon sa COA',
  aboutVerdictP1:
    'Ang matag report nagsugod sa opinyon sa auditor sa mga financial statement sa gobyerno. Adunay upat ka matang:',
  aboutVerdictP2:
    'Ang opinyon mahitungod kung masaligan ba ang mga libro. Dili kini hukom nga adunay nakabuhat og sayop, ug dili kini grado.',
  aboutFindingsH: 'Unsa ang nakit-an, ug unsa ang dili',
  aboutFindingsP1:
    'Ang nakit-an (obserbasyon ang tawag sa COA) usa ka butang nga gimarkahan sa mga auditor sa COA: lagda nga wala masunod, mga rekord nga dili magkatugma, kuwarta nga wala magamit sumala sa gikinahanglan sa balaod. Kauban niini ang rekomendasyon sa COA ug, kasagaran, ang tubag sa pangulohan. Ang nakit-an dili pamatuod nga adunay sayop nga binuhatan.',
  aboutFindingsP2:
    'Dili usab grado ang gidaghanon sa mga nakit-an. Lain-lain sa matag audit team ug tuig kung giunsa pagbahin sa COA ang iyang nakita ngadto sa mga nakit-an, ug ang usa ka nakit-an mahimong adunay pipila ka isyu.',
  aboutFindingsP3:
    'Unsaon namo pag-ihap: ang “14 ka nakit-an” nagpasabot og 14 ka obserbasyon nga adunay numero sa Part II sa report, ang matag usa adunay kaugalingong rekomendasyon. Ang ubang report nagpadayon sa pagnumero sa mga nota nga walay rekomendasyon, sama sa mga buhis nga na-remit. Wala namo kana giihap, ug ang panid sa matag gobyerno nagsulti kung unsang mga numero kadto.',
  aboutRecsH: 'Mga miaging rekomendasyon',
  aboutRecsP:
    'Nalista sa Part III sa matag report ang mga rekomendasyon nga gihatag sa COA sa miaging mga tuig ug kung natuman ba ang matag usa. Among gipakita ang kaugalingong ihap sa COA, sama sa “17 sa 23 ang hingpit nga natuman”. Lain-lain kung unsa ang naapil sa kinatibuk-an: ang ubang report nag-ihap sa matag naunang rekomendasyon nga abli pa, ang uban wala mag-apil sa gisubli sa mga nakit-an sa tuig. Busa dili eksaktong matandi ang kinatibuk-an sa usa ka report sa lain.',
  aboutDisH: 'Mga suspension, disallowance ug charge',
  aboutDisP1:
    'Adunay padayon nga rekord ang COA sa mga notice nga gihatag niini sa matag gobyerno, ug ang matag report naghatag sa balanse nga wala pa mahusay hangtod Disyembre 31:',
  aboutDisP2:
    'Wala gayod namo idugang ang mga suspension sa mga disallowance, tungod kay dili hukom ang suspension. Apil sa mga disallowance nga wala pa mahusay ang mga kantidad nga gi-apela.',
  aboutBudgetH: 'Badyet ug obligasyon',
  aboutBudgetP1:
    'Ang appropriation mao ang gitugot sa lokal nga sanggunian nga gastohon sa gobyerno. Apil sa kataposang badyet ang mga supplemental budget nga gipasa sulod sa tuig. Ang obligasyon mao ang gisaad sa gobyerno nga bayran, sama sa mga kontrata nga gihatag ug mga suweldo nga angay bayran: dili ang nabayad na niini.',
  aboutBudgetP2:
    'Ang bahin nga na-obliga among kuwenta: obligasyon nga gibahin sa kataposang badyet. Ang kuwarta nga wala ma-obliga dili kinahanglan nga natipigan o nausik. Depende sa appropriation, mahimo kining ma-lapse, mobalik, o madala sa sunod nga tuig.',
  aboutSourcesH: 'Asa gikan ang matag numero',
  aboutSourcesP1:
    'Ang matag numero ug kinutlo gikan sa report sa COA ug adunay link niini, uban ang part ug item diin kini nahimutang, ug ang panid diin kini gihatag sa talaan sa sulod sa COA. Ang mga nakit-an, opinyon ug nota sa COA gikutlo sa mga pulong sa COA, dili sa amoa.',
  aboutSourcesP2:
    'Kung ang report mismo ang nagpakita nga sayop ang usa ka numero nga naimprinta niini (sa kaugalingong subtotal, pulong, talaan o appendix niini), among ipakita ang gitul-id nga numero uban ang pahinumdom, ug ilista ang pagtul-id sa panid nga Datos ug mga pagtul-id.',
  aboutLeaveOutH: 'Ang wala namo iapil',
  aboutLeaveOutP:
    'Walay kaugalingong marka, grado o ranggo: ang opinyon lang sa COA ang among gipakita. Walay ngalan sa indibidwal nga empleyado: “the Municipal Treasurer” ang gisulat sa COA, ug mao usab kami. Walay numero gikan sa laing tinubdan: ang tanan nga gipakita gikan sa mga report sa COA.',
  aboutReadH: 'Basaha mismo ang report',
  aboutReadP1:
    'Gibutang sa COA ang mga report sa coa.gov.ph, sa Reports → Annual Audit Reports → Local Government Units. Ablihi ang tuig, dayon ang Region X, dayon ang Provinces, Cities o Municipalities, dayon ang Bukidnon. Kadaghanan sa mga report Word file sulod sa ZIP, uban ang lahi nga executive summary nga PDF.',
  aboutReadP2:
    'Anaa sa Part I ang opinyon sa auditor ug ang na-audit nga mga financial statement. Anaa sa Part II ang mga obserbasyon ug rekomendasyon, uban ang mga tubag sa pangulohan. Anaa sa Part III ang kahimtang sa mga miaging rekomendasyon.',
  aboutLangH: 'Mga pinulongan',
  aboutLangP:
    'Ang Filipino ug Cebuano nga teksto niini nga site unang draft pa, nga naghulat sa pagsusi sa mga lumad nga mamumulong. Gikutlo sa English ang mga pulong sa COA, sama sa pagkasulat sa COA.',
  aboutFaqCaption: 'Mga pulong sa COA, gikan sa FAQ niini',
  aboutFaqDef: 'Kahulugan sumala sa COA',

  dataTitle: 'Datos ug mga pagtul-id',
  dataLede:
    'Ang tanan niini nga site gikan sa mga file sa ubos, nga gikuha gikan sa mga report sa COA. I-download kini ug susiha ang among trabaho.',
  dataDownloadsH: 'I-download ang datos',
  colFile: 'File',
  colWhat: 'Sulod',
  colRows: 'Laray',
  dl_governments: 'Ang 23 ka gobyerno: ngalan, matang ug distrito',
  dl_verdicts: 'Ang opinyon sa COA ug ang parapo niini, usa ka laray matag report',
  dl_figures: 'Lima ka pangunang numero gikan sa na-audit nga mga statement, sumala sa pagkaimprinta ug sa pagpakita',
  'dl_prior-recommendations': 'Mga miaging rekomendasyon: ang kinatibuk-an sa COA ug matag kahimtang, uban ang pulong niini',
  dl_findings: 'Matag nakit-an: ang numero sa COA ug ang unang parapo niini',
  'dl_finding-counts': 'Ang gidaghanon sa nakit-an matag report, ug mga numero nga giimprinta sa COA human niini',
  dl_disallowances: 'Mga suspension, disallowance ug charge nga wala pa mahusay, usa ka laray matag report',
  'dl_disallowance-tables': 'Ang talaan sa COA sa mga notice, laray-laray, para sa matag report nga gikutlo',
  dl_appropriations: 'Ang kataposang badyet, obligasyon ug bahin nga na-obliga sa matag pondo',
  'dl_appropriation-tables': 'Ang statement sa badyet sa COA, laray-laray',
  dl_checks: 'Ang matag pagsusi nga gihimo sa datos, ug ang resulta niini',
  dl_corrections: 'Mga pagtul-id: ang giimprinta sa COA ug ang among gipakita',
  dl_errata: 'Errata nga gipagawas sa COA uban sa report',
  'dl_appendix-notes': 'Mga pahinumdom diin lahi ang obligasyon sa appendix sa report kaysa sa statement sa badyet niini',
  'dl_pdf-reports': 'Mga rekord nga gibasa pinaagi sa kamot gikan sa usa ra ka report nga PDF (Valencia CY 2023)',
  dl_sources: 'Matag file sa COA nga na-download para sa CY {year}, uban ang panid niini sa COA ug SHA-256',
  dataSourcesP:
    'Wala gi-host dinhi ang mismong mga file sa COA (ZIP, Word ug PDF). Ang mga lista sa tinubdan naghatag sa panid sa COA ug SHA-256 checksum sa matag file, busa bisan kinsa makadownload sa samang file gikan sa COA ug makasusi niini.',
  dataCorrectionsH: 'Mga pagtul-id',
  dataCorrectionsP:
    'Walay gibag-o nga hilom. Kung ang report mismo ang nagpakita nga sayop ang usa ka numero nga naimprinta niini, among ipakita ang gitul-id nga numero uban ang pahinumdom, ug ilista dinhi ang pagtul-id uban ang petsa ug rason. Among gilista usab dinhi ang among kaugalingong mga sayop.',
  colDate: 'Petsa',
  colReport: 'Report',
  colFigure: 'Numero',
  colPrinted: 'Giimprinta sa COA',
  colShown: 'Among gipakita',
  colWhy: 'Rason',
  corr_total_liabilities: 'Kinatibuk-ang utang (liabilities)',
  corr_prior_recommendations_total: 'Mga miaging rekomendasyon, kinatibuk-an',
  corr_prior_recommendations_fully_implemented: 'Mga miaging rekomendasyon nga hingpit nga natuman',
  corr_prior_recommendations_not_implemented: 'Mga miaging rekomendasyon nga wala natuman',
  corr_prior_recommendations_closed: 'Mga miaging rekomendasyon nga gisirado',
  corr_prior_recommendations_reiterated: 'Mga miaging rekomendasyon nga gisubli',
  corr_obligations_general_fund: 'Obligasyon, General Fund',
  corr_obligations_special_education_fund: 'Obligasyon, Special Education Fund',
  corr_finding: 'Finding {n}, katapusan sa kinutlo',
  dataErrorH: 'I-report ang sayop',
  dataErrorP:
    'Adunay nakitang sayop? Mag-email sa {email} uban ang gobyerno, ang tuig ug ang numero. Ang matag seksyon sa panid sa usa ka gobyerno adunay link nga magsugod sa email para kaninyo.',

  notFoundTitle: 'Wala makit-an ang panid',
  notFoundP: 'Walay sulod kini nga address.',
  notFoundHome: 'Adto sa lista sa mga gobyerno',
};

export type Lang = 'en' | 'fil' | 'ceb';
export const LANGS: Lang[] = ['en', 'fil', 'ceb'];
export const STRINGS: Record<Lang, Strings> = { en, fil, ceb };
