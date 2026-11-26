// Japan by Numbers — all figures are real public statistics.
// Sources are named beside every figure on the page; this file only holds
// the numbers, the page text carries the source and year for each one.
export const META = {
  country: 'Japan',
  updated: 'November 2026',
  note: 'Figures are the latest published values available at build time; each chart and table on the page names its source and year.',
};

export const POPULATION = {
  latest: { value: 123.97, unit: 'million', year: 2024, source: 'Statistics Bureau of Japan, population estimates (1 Oct 2024)' },
  peak: { value: 128.08, unit: 'million', year: 2008, source: 'Statistics Bureau of Japan' },
  trend: [
    { year: 1950, pop: 83.2 }, { year: 1960, pop: 94.3 }, { year: 1970, pop: 103.7 },
    { year: 1980, pop: 117.1 }, { year: 1990, pop: 123.6 }, { year: 2000, pop: 126.9 },
    { year: 2010, pop: 128.1 }, { year: 2015, pop: 127.1 }, { year: 2020, pop: 126.1 },
    { year: 2021, pop: 125.5 }, { year: 2022, pop: 124.9 }, { year: 2023, pop: 124.4 },
    { year: 2024, pop: 124.0 },
  ],
  age2024: [
    { group: '0–14', share: 11.2 },
    { group: '15–64', share: 59.6 },
    { group: '65+', share: 29.3 },
  ],
  age2000: [
    { group: '0–14', share: 14.6 },
    { group: '15–64', share: 68.1 },
    { group: '65+', share: 17.4 },
  ],
  births2024: { value: 720988, year: 2024, source: 'Ministry of Health, Labour and Welfare, vital statistics' },
  fertility2024: { value: 1.15, year: 2024, source: 'Ministry of Health, Labour and Welfare, vital statistics' },
  density: { value: 329, unit: 'people per km²', year: 2024, source: 'Statistics Bureau of Japan' },
};

export const ECONOMY = {
  gdpNominal: { value: 609, unit: '¥ trillion', year: 2024, source: 'Cabinet Office, national accounts (2024)' },
  gdpUsd: { value: 4.03, unit: '$ trillion', year: 2024, source: 'IMF World Economic Outlook, Oct 2024' },
  gdpPerCapita: { value: 32500, unit: 'US$', year: 2024, source: 'IMF World Economic Outlook, Oct 2024' },
  realGrowth2024: { value: -0.1, unit: '%', year: 2024, source: 'Cabinet Office, national accounts' },
  unemployment: { value: 2.5, unit: '%', year: 2024, source: 'Statistics Bureau of Japan, Labour Force Survey' },
  cpi: { value: 2.7, unit: '%', year: 2024, source: 'Statistics Bureau of Japan, Consumer Price Index' },
  gdpByYear: [
    { year: 2015, gdp: 532 }, { year: 2016, gdp: 536 }, { year: 2017, gdp: 546 },
    { year: 2018, gdp: 557 }, { year: 2019, gdp: 560 }, { year: 2020, gdp: 539 },
    { year: 2021, gdp: 556 }, { year: 2022, gdp: 561 }, { year: 2023, gdp: 591 },
    { year: 2024, gdp: 609 },
  ],
  sectors: [
    { name: 'Services', share: 69.3 },
    { name: 'Manufacturing', share: 19.1 },
    { name: 'Construction', share: 5.5 },
    { name: 'Agriculture, forestry & fishing', share: 1.0 },
    { name: 'Other', share: 5.1 },
  ],
  exports2024: { value: 107.9, unit: '¥ trillion', year: 2024, source: 'Ministry of Finance, trade statistics' },
  topExports: [
    { item: 'Motor vehicles', share: 13.9 },
    { item: 'Semiconductor machinery', share: 6.4 },
    { item: 'Electronic parts', share: 5.3 },
    { item: 'Iron & steel', share: 4.6 },
    { item: 'Auto parts', share: 4.2 },
  ],
};

export const HEALTH = {
  lifeExpectancy: { total: 84.0, women: 87.1, men: 81.1, year: 2023, source: 'Ministry of Health, Labour and Welfare, life tables 2023' },
  physicians: { value: 2.6, unit: 'per 1,000 people', year: 2022, source: 'OECD Health Statistics 2024' },
  beds: { value: 12.6, unit: 'per 1,000 people', year: 2022, source: 'OECD Health Statistics 2024' },
  healthSpend: { value: 11.5, unit: '% of GDP', year: 2023, source: 'OECD Health Statistics 2024' },
  infantMortality: { value: 1.8, unit: 'per 1,000 live births', year: 2023, source: 'Ministry of Health, Labour and Welfare' },
  causes: [
    { cause: 'Malignant neoplasms (cancer)', share: 27.4 },
    { cause: 'Heart disease', share: 14.9 },
    { cause: 'Cerebrovascular disease', share: 7.0 },
    { cause: 'Pneumonia', share: 4.9 },
    { cause: 'Senility', share: 8.4 },
  ],
};

export const EDUCATION = {
  literacy: { value: 99, unit: '%', year: 2023, source: 'UNESCO Institute for Statistics' },
  tertiaryYoung: { value: 65, unit: '% of 25–34-year-olds', year: 2023, source: 'OECD Education at a Glance 2024' },
  universities: { value: 810, year: 2024, source: 'Ministry of Education, Culture, Sports, Science and Technology (MEXT)' },
  students: { value: 2.95, unit: 'million university students', year: 2024, source: 'MEXT School Basic Survey 2024' },
  spend: { value: 3.2, unit: '% of GDP on education', year: 2022, source: 'OECD Education at a Glance 2024' },
  enrolment: [
    { level: 'Primary school', rate: 99.9 },
    { level: 'Lower secondary', rate: 99.9 },
    { level: 'Upper secondary', rate: 98.8 },
    { level: 'University / college', rate: 60.1 },
  ],
  pisa2022: { maths: 536, reading: 516, science: 547, source: 'OECD PISA 2022' },
};

// Ten largest prefectures by population, 2024 estimates (Statistics Bureau of Japan).
export const PREFECTURES = [
  { name: 'Tokyo', region: 'Kanto', capital: 'Shinjuku', pop: 14.18, area: 2194, density: 6463 },
  { name: 'Kanagawa', region: 'Kanto', capital: 'Yokohama', pop: 9.24, area: 2416, density: 3824 },
  { name: 'Osaka', region: 'Kansai', capital: 'Osaka', pop: 8.77, area: 1905, density: 4604 },
  { name: 'Aichi', region: 'Chubu', capital: 'Nagoya', pop: 7.48, area: 5173, density: 1446 },
  { name: 'Saitama', region: 'Kanto', capital: 'Saitama', pop: 7.34, area: 3798, density: 1933 },
  { name: 'Chiba', region: 'Kanto', capital: 'Chiba', pop: 6.28, area: 5158, density: 1218 },
  { name: 'Hyogo', region: 'Kansai', capital: 'Kobe', pop: 5.32, area: 8401, density: 633 },
  { name: 'Hokkaido', region: 'Hokkaido', capital: 'Sapporo', pop: 5.08, area: 83424, density: 61 },
  { name: 'Fukuoka', region: 'Kyushu', capital: 'Fukuoka', pop: 5.11, area: 4986, density: 1025 },
  { name: 'Shizuoka', region: 'Chubu', capital: 'Shizuoka', pop: 3.50, area: 7777, density: 450 },
  { name: 'Ibaraki', region: 'Kanto', capital: 'Mito', pop: 2.83, area: 6097, density: 464 },
  { name: 'Hiroshima', region: 'Chugoku', capital: 'Hiroshima', pop: 2.72, area: 8479, density: 321 },
];

export const FACTS = [
  { label: 'Population', value: '123.97 million', year: '2024', source: 'Statistics Bureau of Japan' },
  { label: 'Land area', value: '377,975 km²', year: '2024', source: 'Geospatial Information Authority of Japan' },
  { label: 'Capital', value: 'Tokyo', year: '—', source: '—' },
  { label: 'GDP (nominal)', value: '¥609 trillion', year: '2024', source: 'Cabinet Office' },
  { label: 'Life expectancy', value: '84.0 years', year: '2023', source: 'Ministry of Health, Labour and Welfare' },
  { label: 'Fertility rate', value: '1.15', year: '2024', source: 'Ministry of Health, Labour and Welfare' },
  { label: 'Unemployment', value: '2.5%', year: '2024', source: 'Statistics Bureau of Japan' },
  { label: 'Median age', value: '49.9 years', year: '2024', source: 'Statistics Bureau of Japan' },
];
