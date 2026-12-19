import type { VerbEntry, VerbForm, VerbTense } from './types'

// Generates the future (hablaré, tendré…) and the conditional (hablaría, tendría…) for every
// verb: their endings (-é… and -ía…) added to the whole infinitive, or to one of the dozen
// irregular stems the two share (tendr-, dir-…). Reflexive and indirect object pronouns go in
// front (me levantaría, me gustaría). Irregular letters are marked afterwards, in irregularity.ts.

const ENDINGS = ['ía', 'ías', 'ía', 'íamos', 'ían']
const ENGLISH_SUBJECTS = ['I', 'you', 's/he', 'we', 'they']

// matched against the end of the infinitive, so compounds follow along (mantener → mantendr-,
// satisfacer → satisfar-), except decir, whose compounds (bendecir) are regular
const IRREGULAR_STEMS: [ending: string, stem: string][] = [
    ['tener', 'tendr'], ['poner', 'pondr'], ['venir', 'vendr'], ['salir', 'saldr'], ['valer', 'valdr'],
    ['poder', 'podr'], ['querer', 'querr'], ['saber', 'sabr'], ['haber', 'habr'], ['caber', 'cabr'], ['hacer', 'har'], ['facer', 'far'],
]

// modal verbs read better with their own English modal than with "would" / "will"
const MODAL_ENGLISH: Record<'would' | 'will', Record<string, string>> = {
    would: { poder: 'could', deber: 'should' },
    will: { poder: 'will be able to', deber: 'will have to' },
}

export function conditionalStem(base: string): string {
    if (base === 'decir') return 'dir'
    const irregular = IRREGULAR_STEMS.find(([ending]) => base.endsWith(ending))
    if (irregular) return base.slice(0, -irregular[0].length) + irregular[1]
    return base.replace('í', 'i') // oír → oiría, reír → reiría
}

// "s/he has breakfast" → "s/he would have breakfast" (or "will have"), taking the verb's plain
// form from the yo row (I have breakfast) since the other rows are conjugated (has, is…)
export function auxiliaryEnglish(aux: 'would' | 'will', row: string, i: number, yoEnglish: string, base: string): string {
    const subject = ENGLISH_SUBJECTS[i]
    const modal = MODAL_ENGLISH[aux][base]
    if (modal) return `${subject} ${modal}`
    if (row.startsWith(subject + ' ') && yoEnglish.startsWith('I ')) {
        const yoVerb = yoEnglish.split(' ')[1]
        const rest = row.slice(subject.length + 1).split(' ').slice(1).join(' ')
        return `${subject} ${aux} ${yoVerb === 'am' ? 'be' : yoVerb}${rest ? ' ' + rest : ''}`
    }
    // rows that don't start with the person, like "it hurts me" or "it dawns, s/he wakes up"
    return row.split(', ').map(clause => clause.replace(/^(\S+) (\w+?)s\b/, `$1 ${aux} $2`)).join(', ')
}

// The future (tendré, hablaré…) and the conditional (tendría, hablaría…) share their stem, so
// both are built here from the same pieces.
export function buildConditional(verb: VerbEntry): VerbTense {
    return buildFromStem(verb, 'would', ENDINGS, stem => `${stem}ía / ${stem}ían`, (regular, base, stem) => {
        const formation = regular
            ? `It is formed by adding the -ía endings to the whole infinitive (${base} → ${stem}ía).`
            : `It uses the irregular stem ${stem}- (the same one as the future) plus the -ía endings.`
        return `The Conditional is used for what would happen (if something else were true), for polite requests (¿podría ayudarme?), and for wishes (me gustaría). ${formation}`
    })
}

const FUTURE_ENDINGS = ['é', 'ás', 'á', 'emos', 'án']

export function buildFuture(verb: VerbEntry): VerbTense {
    return buildFromStem(verb, 'will', FUTURE_ENDINGS, stem => `${stem}á / ${stem}án`, (regular, base, stem) => {
        const formation = regular
            ? `It is formed by adding the endings -é, -ás, -á, -emos, -án to the whole infinitive (${base} → ${stem}é).`
            : `It uses the irregular stem ${stem}- (the same one as the conditional) plus the endings -é, -ás, -á, -emos, -án.`
        return `The Future is used for what will happen (mañana tendremos tiempo), and also to guess about the present (¿qué hora será? — I wonder what time it is). In everyday speech ir a + infinitive is often used instead. ${formation}`
    })
}

function buildFromStem(
    verb: VerbEntry,
    aux: 'would' | 'will',
    endings: string[],
    gustarForms: (stem: string) => string,
    describe: (regular: boolean, base: string, stem: string) => string,
): VerbTense {
    const [firstWord, ...rest] = verb.infinitive.split(' ')
    const tail = rest.length ? ' ' + rest.join(' ') : '' // pedir prestado, hacer snowboard
    const reflexive = firstWord.endsWith('se')
    const base = reflexive ? firstWord.slice(0, -2) : firstWord
    const stem = conditionalStem(base)
    const present = verb.tenses[0].forms
    const yoEnglish = present[0].english

    const forms = present.map((form, i): VerbForm => {
        const english = auxiliaryEnglish(aux, form.english, i, yoEnglish, base)
        if (form.spanish.includes(' / ')) {
            // gustar-style verbs show both singular and plural (me gustaría / me gustarían)
            const object = form.spanish.split(' ')[0]
            return { spanish: gustarForms(stem).split(' / ').map(w => `${object} ${w}`).join(' / '), english }
        }
        const pronoun = reflexive ? form.spanish.split(' ')[0] + ' ' : ''
        return { spanish: `${pronoun}${stem}${endings[i]}${tail}`, english }
    })

    const regular = stem === base.replace('í', 'i')
    return { description: describe(regular, base, stem), forms }
}
