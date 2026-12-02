// Dose of Reality: published figures (survey-weighted, U.S. adults 20+, NHANES 1999–2023).
// Source of truth: the live dashboard and the dbt marts in github.com/didemmrsln/dose-of-reality.
// Do not edit by hand without re-checking against the repository.

export const DOSE_BLOCKS = [
  '1999–02', '2003–04', '2005–06', '2007–08', '2009–10',
  '2011–12', '2013–14', '2015–16', '2017–20', '2021–23',
];

export interface DoseSeries {
  id: string;
  label: string;
  values: number[];
  color: string;
}

// Overall trends, % per survey block.
export const DOSE_TREND: DoseSeries[] = [
  { id: 'any', label: 'Any supplement (all adults)', color: '#EDE8E1',
    values: [52.0, 53.8, 53.7, 48.8, 49.6, 51.9, 53.7, 55.8, 58.4, 60.2] },
  { id: 'multi', label: '2+ products (vitamin/mineral users)', color: '#B8976C',
    values: [48.5, 49.2, 48.4, 45.7, 43.2, 48.5, 49.2, 51.1, 53.4, 56.9] },
  { id: 'ovl', label: 'Same ingredient in 2+ products (users)', color: '#7A8A94',
    values: [38.4, 39.4, 40.5, 37.1, 33.8, 36.9, 36.6, 36.3, 36.9, 40.5] },
  { id: 'exc', label: 'Above a UL for at least one of five (users)', color: '#C8442C',
    values: [26.6, 23.1, 24.3, 22.6, 21.3, 22.2, 26.8, 26.0, 28.0, 31.7] },
];

export interface DoseGroup {
  id: string;
  ov: number[]; // % of users with the same ingredient in 2+ products (any ingredient)
  ex: number[]; // % of users above a UL for at least one of five ingredients
  n: number[];  // users per block
}

export interface DoseIngredient {
  id: string;
  color: string;
  ov: number[]; // % of users with overlap within this ingredient
  ex: number[]; // % of users above the UL for this ingredient
}

export const DOSE_INGREDIENTS: DoseIngredient[] = [
  { id: 'Vitamin D', color: '#C8442C',
    ov: [14.2, 14.8, 16.2, 20.1, 21.9, 25.3, 24.7, 25.3, 27.7, 31.5],
    ex: [0.0, 0.0, 0.1, 0.5, 1.6, 4.1, 7.0, 9.6, 10.4, 16.5] },
  { id: 'Iron', color: '#B8976C',
    ov: [6.6, 5.5, 7.2, 8.0, 5.1, 6.1, 4.3, 9.9, 6.0, 10.1],
    ex: [8.3, 7.4, 5.5, 8.8, 10.1, 9.0, 12.4, 15.3, 19.6, 17.6] },
  { id: 'Magnesium', color: '#EDE8E1',
    ov: [11.8, 9.7, 10.8, 8.7, 7.4, 10.6, 10.1, 11.9, 13.8, 15.6],
    ex: [7.1, 6.5, 5.5, 6.6, 5.0, 6.1, 9.1, 12.7, 14.7, 13.7] },
  { id: 'Niacin', color: '#7A8A94',
    ov: [8.4, 9.2, 9.3, 8.7, 5.9, 8.9, 8.4, 8.9, 10.2, 9.7],
    ex: [24.1, 21.4, 22.3, 19.3, 17.6, 20.4, 20.4, 17.6, 18.2, 12.3] },
  { id: 'Zinc', color: '#8A9A7B',
    ov: [11.2, 9.6, 8.7, 9.0, 6.3, 8.1, 7.9, 10.2, 10.6, 15.7],
    ex: [3.6, 3.9, 3.8, 4.6, 3.9, 4.3, 4.2, 3.9, 5.1, 10.8] },
];

export const DOSE_GROUPS: Record<'sex' | 'age' | 'eth', { label: string; groups: DoseGroup[] }> = {
  sex: {
    label: 'Sex',
    groups: [
      { id: 'Female',
        ov: [41.2, 40.9, 45.0, 41.5, 37.8, 40.6, 40.9, 38.8, 39.3, 44.2],
        ex: [28.8, 22.3, 23.8, 23.6, 21.8, 22.6, 27.5, 26.4, 29.5, 34.3],
        n: [2973, 1494, 1444, 1476, 1581, 1490, 1644, 1634, 2751, 1797] },
      { id: 'Male',
        ov: [34.5, 37.3, 34.1, 30.6, 28.3, 31.4, 30.3, 32.7, 33.6, 35.4],
        ex: [23.5, 24.1, 25.0, 21.1, 20.6, 21.5, 25.7, 25.5, 26.0, 28.0],
        n: [1911, 1046, 941, 1087, 1166, 1072, 1100, 1136, 1972, 1132] },
    ],
  },
  age: {
    label: 'Age',
    groups: [
      { id: '20–34',
        ov: [26.4, 30.3, 26.5, 25.6, 18.7, 28.8, 26.0, 25.4, 21.7, 27.2],
        ex: [27.7, 24.3, 25.7, 23.2, 19.7, 20.0, 20.1, 23.7, 22.2, 23.5],
        n: [1168, 540, 639, 385, 459, 480, 524, 503, 730, 330] },
      { id: '35–49',
        ov: [36.9, 35.6, 39.0, 30.6, 27.9, 29.9, 32.5, 33.2, 30.7, 34.3],
        ex: [28.7, 22.1, 22.5, 19.7, 18.7, 19.8, 27.5, 23.6, 32.9, 23.9],
        n: [1077, 499, 517, 526, 631, 568, 606, 589, 940, 477] },
      { id: '50–64',
        ov: [47.2, 43.1, 45.7, 42.9, 40.2, 40.1, 37.6, 38.2, 42.6, 41.6],
        ex: [26.1, 23.8, 24.2, 20.1, 23.0, 23.4, 26.2, 25.5, 25.3, 36.4],
        n: [1082, 574, 518, 740, 732, 722, 762, 768, 1400, 853] },
      { id: '65+',
        ov: [43.5, 48.5, 50.3, 46.7, 43.9, 46.4, 47.4, 44.3, 46.3, 52.3],
        ex: [22.5, 22.3, 25.3, 28.6, 23.2, 24.7, 32.2, 30.0, 31.1, 37.9],
        n: [1557, 927, 711, 912, 925, 792, 852, 910, 1653, 1269] },
    ],
  },
  eth: {
    label: 'Ethnicity',
    groups: [
      { id: 'Mexican American',
        ov: [25.5, 26.9, 27.9, 19.1, 25.1, 23.9, 23.1, 30.4, 29.6, 31.6],
        ex: [24.4, 22.4, 24.3, 14.9, 16.8, 19.2, 18.7, 23.1, 27.7, 30.3],
        n: [869, 386, 349, 331, 405, 165, 272, 405, 429, 145] },
      { id: 'Non-Hispanic Black',
        ov: [23.6, 25.2, 29.6, 27.3, 19.4, 27.9, 29.6, 26.7, 28.7, 38.5],
        ex: [24.3, 23.1, 28.1, 19.5, 20.9, 24.1, 23.8, 26.5, 27.2, 30.0],
        n: [654, 352, 416, 451, 423, 605, 463, 519, 1133, 255] },
      { id: 'Non-Hispanic White',
        ov: [41.0, 42.1, 42.6, 40.2, 37.8, 40.0, 39.8, 39.6, 40.0, 43.0],
        ex: [27.0, 22.7, 24.2, 24.1, 22.1, 22.8, 28.6, 27.1, 29.1, 32.0],
        n: [3001, 1628, 1452, 1422, 1503, 1104, 1355, 1043, 1900, 1990] },
      { id: 'Other Hispanic',
        ov: [33.2, 41.2, 35.6, 26.9, 24.6, 27.7, 24.9, 27.7, 29.5, 25.5],
        ex: [23.1, 19.8, 19.0, 21.2, 21.6, 20.1, 24.2, 22.0, 24.2, 32.3],
        n: [198, 65, 52, 250, 251, 224, 217, 331, 444, 243] },
      { id: 'Other incl. multiracial',
        ov: [34.1, 27.2, 38.2, 32.5, 22.8, 29.7, 30.5, 29.9, 32.9, 42.3],
        ex: [28.4, 30.2, 22.4, 14.6, 17.1, 16.6, 20.0, 22.2, 24.5, 30.6],
        n: [162, 109, 116, 109, 165, 464, 437, 472, 817, 296] },
    ],
  },
};

// 2021–23, share above a UL by number of products (vitamin/mineral users).
export const DOSE_PRODUCT_SPLIT = [
  { label: '1 product', short: '1 product', value: 11.2, n: 1120 },
  { label: '2+ products, no shared ingredient', short: '2+, no overlap', value: 45.9, n: 506 },
  { label: '2+ products, shared ingredient', short: '2+, overlap', value: 47.6, n: 1303 },
];
