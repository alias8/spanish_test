import type { VerbEntry, VerbForm, VerbTense } from './types'
import { presentSubjunctive } from './imperative'

// Generates the present subjunctive (hable, tenga, duerma…) for every verb from its present tense:
//   - yo/él take the yo form minus -o, with the vowel swapped (hablo → hable, tengo → tenga), plus
//     the -car/-gar/-zar/-guar spelling changes; tú adds -s and ellos adds -n
//   - nosotros keeps an irregular yo stem (tengamos, conozcamos) but undoes a stem change
//     (pensemos, podamos), except that -ir verbs keep a smaller one (pidamos, durmamos, sintamos)
//   - the six verbs whose yo form doesn't end in -o are listed by hand (sea, esté, vaya…)
// Irregular letters are marked afterwards, in irregularity.ts.

const OVERRIDES: Record<string, string> = { ser: 'sea', estar: 'esté', ir: 'vaya', dar: 'dé', saber: 'sepa', haber: 'haya' }

// [changed, original, -ir nosotros] stem changes the present can make, tried in order (üe is
// o→ue after g, as in avergüenzo → avergoncemos). The last
// two only add an accent (envío, reúno), so -ir verbs undo them fully (reunamos).
const STEM_CHANGES: [changed: string, original: string, irNosotros: string | null][] = [
    ['ie', 'e', 'i'], ['ue', 'o', 'u'], ['üe', 'o', null], ['ue', 'u', null], ['i', 'e', 'i'], ['í', 'e', 'i'], ['í', 'i', null], ['ú', 'u', null],
]

function stripAccents(word: string): string {
    return word.normalize('NFD').replace(/́/g, '').normalize('NFC')
}

function nosotrosStem(yoStem: string, infinitiveStem: string, isIr: boolean): string {
    if (yoStem === infinitiveStem) return yoStem
    for (const [changed, original, irNosotros] of STEM_CHANGES) {
        const at = yoStem.lastIndexOf(changed)
        if (at === -1) continue
        const swap = (vowel: string) => yoStem.slice(0, at) + vowel + yoStem.slice(at + changed.length)
        if (swap(original) !== infinitiveStem) continue
        return swap(isIr && irNosotros ? irNosotros : original)
    }
    return yoStem // an irregular yo (tengo, conozco, sigo) carries through to nosotros
}

export function buildPresentSubjunctive(verb: VerbEntry): VerbTense {
    const [firstWord, ...rest] = verb.infinitive.split(' ')
    const tail = rest.length ? ' ' + rest.join(' ') : '' // pedir prestado, hacer snowboard
    const reflexive = firstWord.endsWith('se')
    const base = reflexive ? firstWord.slice(0, -2) : firstWord
    const isAr = base.endsWith('ar')
    const present = verb.tenses[0].forms
    const english = present.map(form => `that ${form.english}`)

    if (present[0].spanish.includes(' / ')) {
        // gustar-style verbs show both singular and plural (me guste / me gusten), built from él (gusta)
        const el = present[2].spanish.split(' ')[1]
        const subj = presentSubjunctive(el.slice(0, -1) + 'o', isAr)
        const forms = present.map((form, i): VerbForm => {
            const object = form.spanish.split(' ')[0]
            return { spanish: `${object} ${subj} / ${object} ${subj}n`, english: english[i] }
        })
        return { description: describe(`the él form of the present (${el})`), forms }
    }

    // present forms without the reflexive pronoun or the tail (me levanto → levanto)
    const bare = (form: VerbForm) => {
        let s = form.spanish
        if (tail && s.endsWith(tail)) s = s.slice(0, -tail.length)
        if (reflexive) s = s.split(' ').slice(1).join(' ')
        return s
    }
    const yo = bare(present[0])
    const override = OVERRIDES[base]
    const singular = override ?? presentSubjunctive(yo, isAr)
    const nosotros = override
        ? stripAccents(override) + 'mos'
        : presentSubjunctive(nosotrosStem(yo.slice(0, -1), base.slice(0, -2), !isAr && !base.endsWith('er')) + 'o', isAr) + 'mos'
    // dé is the only form with an accent that tú and ellos drop (des, den, but estés, estén)
    const words = [singular, singular === 'dé' ? 'des' : singular + 's', singular, nosotros, singular === 'dé' ? 'den' : singular + 'n']

    const forms = words.map((word, i): VerbForm => {
        const pronoun = reflexive ? present[i].spanish.split(' ')[0] + ' ' : ''
        return { spanish: `${pronoun}${word}${tail}`, english: english[i] }
    })
    return { description: describe(override ? undefined : `the yo form of the present (${yo})`), forms }
}

function describe(source?: string): string {
    const formation = source
        ? ` It is formed from ${source}, dropping the last vowel and swapping to the opposite one: -ar verbs take -e endings, and -er/-ir verbs take -a endings.`
        : ' Its yo form in the present doesn\'t end in -o, so its stem is irregular.'
    return `The Present Subjunctive is used after expressions of wishing, doubt and emotion (quiero que…, espero que…, ojalá…), and after cuando for things that haven't happened yet. The usted and ustedes commands and all negative commands use these forms too.${formation}`
}
