export type ConjugationEntry = { id: string; stem: string; ending: string }
export type ConjugationRow = { pronoun: string; cells: ConjugationEntry[] }
export type ConjugationScreen = { kind: 'conjugation'; label: string; description: string; verbs: string[]; rows: ConjugationRow[]; hints?: boolean }

export const VERB_PRONOUNS = ['Yo', 'Tú', 'Él / Ud.', 'Nosotros', 'Ellos / Uds.'] as const
export const INFINITIVE_ITEMS = ['Infinitive', 'Past participle', 'Gerund'] as const
export const IMPERATIVE_PRONOUNS = ['Tú', 'Ud.', 'Uds.'] as const
export const TENSE_META = [
    { name: 'Indicative Present', spanishName: 'El Presente', pronouns: VERB_PRONOUNS },
    { name: 'Indicative Preterite', spanishName: 'El Pretérito Indefinido', pronouns: VERB_PRONOUNS },
    { name: 'Indicative Imperfect', spanishName: 'El Pretérito Imperfecto', pronouns: VERB_PRONOUNS },
    { name: 'Indicative Future', spanishName: 'El Futuro Simple', pronouns: VERB_PRONOUNS },
    { name: 'Indicative Conditional', spanishName: 'El Condicional Simple', pronouns: VERB_PRONOUNS },
    { name: 'Indicative Present Perfect', spanishName: 'El Pretérito Perfecto', pronouns: VERB_PRONOUNS },
    { name: 'Indicative Pluperfect', spanishName: 'El Pretérito Pluscuamperfecto', pronouns: VERB_PRONOUNS },
    { name: 'Present Subjunctive', spanishName: 'El Presente de Subjuntivo', pronouns: VERB_PRONOUNS },
    { name: 'Imperfect Subjunctive', spanishName: 'El Pretérito Imperfecto de Subjuntivo', pronouns: VERB_PRONOUNS },
    { name: 'Affirmative Imperative', spanishName: 'El Imperativo Afirmativo', pronouns: IMPERATIVE_PRONOUNS },
    { name: 'Negative Imperative', spanishName: 'El Imperativo Negativo', pronouns: IMPERATIVE_PRONOUNS },
] as const
// positions in TENSE_META (and so in every verb's tenses) of the tenses that need special handling.
// The first three (present, preterite, imperfect) are hand-written per verb; the rest are generated.
export const PRETERITE = 1
export const FUTURE = 3
export const CONDITIONAL = 4
export const PRESENT_PERFECT = 5
export const PLUPERFECT = 6
export const PRESENT_SUBJUNCTIVE = 7
export const IMPERFECT_SUBJUNCTIVE = 8
export const AFFIRMATIVE_IMPERATIVE = 9
export const NEGATIVE_IMPERATIVE = 10

// [start, end) character offsets into `spanish` of letters that break the regular pattern,
// computed in irregularity.ts (never hand-written)
export type CharRange = [start: number, end: number]
export type VerbForm = { spanish: string; english: string; irregular?: CharRange[] }
export type VerbTense = {
    description?: string
    example?: { spanish: string; english: string }
    forms: VerbForm[] // aligned with the tense's TENSE_META pronouns by index
}
export type VerbInfoRow = { spanish: string; english: string; irregular?: CharRange[] }
export type VerbEntry = {
    infinitive: string
    translation: string
    summary?: string
    infinitiveForms: VerbInfoRow[] // aligned with INFINITIVE_ITEMS by index
    tenses: VerbTense[] // aligned with TENSE_META by index; the imperatives (the last two) are optional, always both or neither
}
export type VerbLookupScreen = { kind: 'verbs'; label: string }
