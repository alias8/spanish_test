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

// Generates the imperfect subjunctive (hablara, tuviera, fuera…) for every verb from the ellos
// form of the preterite: drop -ron and add -ra, -ras, -ra, -ramos, -ran, with an accent on the
// vowel before -ramos (tuvieron → tuviera, tuviéramos). Every irregular preterite carries through
// (tuviera, dijera, fuera). The -se forms (hablase) mean the same, and aren't shown.
const IMPERFECT_SUBJUNCTIVE_ENDINGS = ['ra', 'ras', 'ra', 'ramos', 'ran']
const ACCENTED: Record<string, string> = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' }

function imperfectSubjunctiveWords(ellosPreterite: string): string[] {
    if (!ellosPreterite.endsWith('ron')) throw new Error(`preterite "${ellosPreterite}" doesn't end in -ron`)
    const stem = ellosPreterite.slice(0, -3)
    return IMPERFECT_SUBJUNCTIVE_ENDINGS.map((ending, i) =>
        i === 3 ? stem.slice(0, -1) + (ACCENTED[stem.slice(-1)] ?? stem.slice(-1)) + ending : stem + ending)
}

// "I had" → "if I had", and "was" → "were" (if I were)
function imperfectSubjunctiveEnglish(preterite: string): string {
    return `if ${preterite.replace(/\bwas\b/g, 'were')}`
}

export function buildImperfectSubjunctive(verb: VerbEntry): VerbTense {
    const [firstWord, ...rest] = verb.infinitive.split(' ')
    const tail = rest.length ? ' ' + rest.join(' ') : '' // pedir prestado, hacer snowboard
    const reflexive = firstWord.endsWith('se')
    const preterite = verb.tenses[1].forms
    const english = preterite.map(form => imperfectSubjunctiveEnglish(form.english))

    let ellos: string
    let forms: VerbForm[]
    if (preterite[4].spanish.includes(' / ')) {
        // gustar-style verbs show both singular and plural (me gustara / me gustaran), built from ellos (gustaron)
        ellos = preterite[4].spanish.split(' / ')[1].split(' ')[1]
        const words = imperfectSubjunctiveWords(ellos)
        forms = preterite.map((form, i): VerbForm => {
            const object = form.spanish.split(' ')[0]
            return { spanish: `${object} ${words[2]} / ${object} ${words[4]}`, english: english[i] }
        })
    } else {
        let s = preterite[4].spanish
        if (tail && s.endsWith(tail)) s = s.slice(0, -tail.length)
        if (reflexive) s = s.split(' ').slice(1).join(' ')
        ellos = s
        const words = imperfectSubjunctiveWords(ellos)
        forms = words.map((word, i): VerbForm => {
            const pronoun = reflexive ? preterite[i].spanish.split(' ')[0] + ' ' : ''
            return { spanish: `${pronoun}${word}${tail}`, english: english[i] }
        })
    }
    const description = `The Imperfect Subjunctive is used in "if" clauses about things that aren't true or aren't likely (si tuviera tiempo, viajaría — if I had time, I would travel), and wherever the present subjunctive would be used but the sentence is in the past (quería que vinieras — I wanted you to come). It is formed from the ellos form of the preterite (${ellos}), dropping -ron and adding -ra, -ras, -ra, -ramos, -ran.`
    return { description, forms }
}
