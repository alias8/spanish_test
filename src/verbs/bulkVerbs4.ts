import type { VerbEntry } from './types'
import { simpleVerb } from './helpers'

export const BULK_VERBS_4: VerbEntry[] = [
    simpleVerb('llover', 'to rain', [
        ['llover', 'to rain'], ['llovido', 'rained'], ['lloviendo', 'raining'],
    ], [
        ['lluevo', 'I rain'], ['llueves', 'you rain'], ['llueve', 's/he rains'],
        ['llovemos', 'we rain'], ['llueven', 'they rain'],
    ], [
        ['lloví', 'I rained'], ['lloviste', 'you rained'], ['llovió', 's/he rained'],
        ['llovimos', 'we rained'], ['llovieron', 'they rained'],
    ], [
        ['llovía', 'I used to rain'], ['llovías', 'you used to rain'], ['llovía', 's/he used to rain'],
        ['llovíamos', 'we used to rain'], ['llovían', 'they used to rain'],
    ]),
    simpleVerb('nevar', 'to snow', [
        ['nevar', 'to snow'], ['nevado', 'snowed'], ['nevando', 'snowing'],
    ], [
        ['nievo', 'I snow'], ['nievas', 'you snow'], ['nieva', 's/he snows'],
        ['nevamos', 'we snow'], ['nievan', 'they snow'],
    ], [
        ['nevé', 'I snowed'], ['nevaste', 'you snowed'], ['nevó', 's/he snowed'],
        ['nevamos', 'we snowed'], ['nevaron', 'they snowed'],
    ], [
        ['nevaba', 'I used to snow'], ['nevabas', 'you used to snow'], ['nevaba', 's/he used to snow'],
        ['nevábamos', 'we used to snow'], ['nevaban', 'they used to snow'],
    ]),
    simpleVerb('esquiar', 'to ski', [
        ['esquiar', 'to ski'], ['esquiado', 'skied'], ['esquiando', 'skiing'],
    ], [
        ['esquío', 'I ski'], ['esquías', 'you ski'], ['esquía', 's/he skis'],
        ['esquiamos', 'we ski'], ['esquían', 'they ski'],
    ], [
        ['esquié', 'I skied'], ['esquiaste', 'you skied'], ['esquió', 's/he skied'],
        ['esquiamos', 'we skied'], ['esquiaron', 'they skied'],
    ], [
        ['esquiaba', 'I used to ski'], ['esquiabas', 'you used to ski'], ['esquiaba', 's/he used to ski'],
        ['esquiábamos', 'we used to ski'], ['esquiaban', 'they used to ski'],
    ]),
    simpleVerb('hacer snowboard', 'to snowboard', [
        ['hacer snowboard', 'to snowboard'], ['hecho snowboard', 'snowboarded'], ['haciendo snowboard', 'snowboarding'],
    ], [
        ['hago snowboard', 'I snowboard'], ['haces snowboard', 'you snowboard'], ['hace snowboard', 's/he snowboards'],
        ['hacemos snowboard', 'we snowboard'], ['hacen snowboard', 'they snowboard'],
    ], [
        ['hice snowboard', 'I snowboarded'], ['hiciste snowboard', 'you snowboarded'], ['hizo snowboard', 's/he snowboarded'],
        ['hicimos snowboard', 'we snowboarded'], ['hicieron snowboard', 'they snowboarded'],
    ], [
        ['hacía snowboard', 'I used to snowboard'], ['hacías snowboard', 'you used to snowboard'], ['hacía snowboard', 's/he used to snowboard'],
        ['hacíamos snowboard', 'we used to snowboard'], ['hacían snowboard', 'they used to snowboard'],
    ]),
    simpleVerb('acampar', 'to camp', [
        ['acampar', 'to camp'], ['acampado', 'camped'], ['acampando', 'camping'],
    ], [
        ['acampo', 'I camp'], ['acampas', 'you camp'], ['acampa', 's/he camps'],
        ['acampamos', 'we camp'], ['acampan', 'they camp'],
    ], [
        ['acampé', 'I camped'], ['acampaste', 'you camped'], ['acampó', 's/he camped'],
        ['acampamos', 'we camped'], ['acamparon', 'they camped'],
    ], [
        ['acampaba', 'I used to camp'], ['acampabas', 'you used to camp'], ['acampaba', 's/he used to camp'],
        ['acampábamos', 'we used to camp'], ['acampaban', 'they used to camp'],
    ]),
    simpleVerb('usar', 'to use', [
        ['usar', 'to use'], ['usado', 'used'], ['usando', 'using'],
    ], [
        ['uso', 'I use'], ['usas', 'you use'], ['usa', 's/he uses'],
        ['usamos', 'we use'], ['usan', 'they use'],
    ], [
        ['usé', 'I used'], ['usaste', 'you used'], ['usó', 's/he used'],
        ['usamos', 'we used'], ['usaron', 'they used'],
    ], [
        ['usaba', 'I used to use'], ['usabas', 'you used to use'], ['usaba', 's/he used to use'],
        ['usábamos', 'we used to use'], ['usaban', 'they used to use'],
    ]),
    simpleVerb('fumar', 'to smoke', [
        ['fumar', 'to smoke'], ['fumado', 'smoked'], ['fumando', 'smoking'],
    ], [
        ['fumo', 'I smoke'], ['fumas', 'you smoke'], ['fuma', 's/he smokes'],
        ['fumamos', 'we smoke'], ['fuman', 'they smoke'],
    ], [
        ['fumé', 'I smoked'], ['fumaste', 'you smoked'], ['fumó', 's/he smoked'],
        ['fumamos', 'we smoked'], ['fumaron', 'they smoked'],
    ], [
        ['fumaba', 'I used to smoke'], ['fumabas', 'you used to smoke'], ['fumaba', 's/he used to smoke'],
        ['fumábamos', 'we used to smoke'], ['fumaban', 'they used to smoke'],
    ]),
    simpleVerb('parar', 'to stop', [
        ['parar', 'to stop'], ['parado', 'stopped'], ['parando', 'stopping'],
    ], [
        ['paro', 'I stop'], ['paras', 'you stop'], ['para', 's/he stops'],
        ['paramos', 'we stop'], ['paran', 'they stop'],
    ], [
        ['paré', 'I stopped'], ['paraste', 'you stopped'], ['paró', 's/he stopped'],
        ['paramos', 'we stopped'], ['pararon', 'they stopped'],
    ], [
        ['paraba', 'I used to stop'], ['parabas', 'you used to stop'], ['paraba', 's/he used to stop'],
        ['parábamos', 'we used to stop'], ['paraban', 'they used to stop'],
    ]),
    simpleVerb('responder', 'to answer, to respond', [
        ['responder', 'to answer'], ['respondido', 'answered'], ['respondiendo', 'answering'],
    ], [
        ['respondo', 'I answer'], ['respondes', 'you answer'], ['responde', 's/he answers'],
        ['respondemos', 'we answer'], ['responden', 'they answer'],
    ], [
        ['respondí', 'I answered'], ['respondiste', 'you answered'], ['respondió', 's/he answered'],
        ['respondimos', 'we answered'], ['respondieron', 'they answered'],
    ], [
        ['respondía', 'I used to answer'], ['respondías', 'you used to answer'], ['respondía', 's/he used to answer'],
        ['respondíamos', 'we used to answer'], ['respondían', 'they used to answer'],
    ]),
    simpleVerb('odiar', 'to hate', [
        ['odiar', 'to hate'], ['odiado', 'hated'], ['odiando', 'hating'],
    ], [
        ['odio', 'I hate'], ['odias', 'you hate'], ['odia', 's/he hates'],
        ['odiamos', 'we hate'], ['odian', 'they hate'],
    ], [
        ['odié', 'I hated'], ['odiaste', 'you hated'], ['odió', 's/he hated'],
        ['odiamos', 'we hated'], ['odiaron', 'they hated'],
    ], [
        ['odiaba', 'I used to hate'], ['odiabas', 'you used to hate'], ['odiaba', 's/he used to hate'],
        ['odiábamos', 'we used to hate'], ['odiaban', 'they used to hate'],
    ]),
    simpleVerb('preferir', 'to prefer', [
        ['preferir', 'to prefer'], ['preferido', 'preferred'], ['prefiriendo', 'preferring'],
    ], [
        ['prefiero', 'I prefer'], ['prefieres', 'you prefer'], ['prefiere', 's/he prefers'],
        ['preferimos', 'we prefer'], ['prefieren', 'they prefer'],
    ], [
        ['preferí', 'I preferred'], ['preferiste', 'you preferred'], ['prefirió', 's/he preferred'],
        ['preferimos', 'we preferred'], ['prefirieron', 'they preferred'],
    ], [
        ['prefería', 'I used to prefer'], ['preferías', 'you used to prefer'], ['prefería', 's/he used to prefer'],
        ['preferíamos', 'we used to prefer'], ['preferían', 'they used to prefer'],
    ]),
    simpleVerb('llenar', 'to fill', [
        ['llenar', 'to fill'], ['llenado', 'filled'], ['llenando', 'filling'],
    ], [
        ['lleno', 'I fill'], ['llenas', 'you fill'], ['llena', 's/he fills'],
        ['llenamos', 'we fill'], ['llenan', 'they fill'],
    ], [
        ['llené', 'I filled'], ['llenaste', 'you filled'], ['llenó', 's/he filled'],
        ['llenamos', 'we filled'], ['llenaron', 'they filled'],
    ], [
        ['llenaba', 'I used to fill'], ['llenabas', 'you used to fill'], ['llenaba', 's/he used to fill'],
        ['llenábamos', 'we used to fill'], ['llenaban', 'they used to fill'],
    ]),
    simpleVerb('visitar', 'to visit', [
        ['visitar', 'to visit'], ['visitado', 'visited'], ['visitando', 'visiting'],
    ], [
        ['visito', 'I visit'], ['visitas', 'you visit'], ['visita', 's/he visits'],
        ['visitamos', 'we visit'], ['visitan', 'they visit'],
    ], [
        ['visité', 'I visited'], ['visitaste', 'you visited'], ['visitó', 's/he visited'],
        ['visitamos', 'we visited'], ['visitaron', 'they visited'],
    ], [
        ['visitaba', 'I used to visit'], ['visitabas', 'you used to visit'], ['visitaba', 's/he used to visit'],
        ['visitábamos', 'we used to visit'], ['visitaban', 'they used to visit'],
    ]),
    simpleVerb('explorar', 'to explore', [
        ['explorar', 'to explore'], ['explorado', 'explored'], ['explorando', 'exploring'],
    ], [
        ['exploro', 'I explore'], ['exploras', 'you explore'], ['explora', 's/he explores'],
        ['exploramos', 'we explore'], ['exploran', 'they explore'],
    ], [
        ['exploré', 'I explored'], ['exploraste', 'you explored'], ['exploró', 's/he explored'],
        ['exploramos', 'we explored'], ['exploraron', 'they explored'],
    ], [
        ['exploraba', 'I used to explore'], ['explorabas', 'you used to explore'], ['exploraba', 's/he used to explore'],
        ['explorábamos', 'we used to explore'], ['exploraban', 'they used to explore'],
    ]),
    simpleVerb('parecer', 'to seem, to appear', [
        ['parecer', 'to seem'], ['parecido', 'seemed'], ['pareciendo', 'seeming'],
    ], [
        ['parezco', 'I seem'], ['pareces', 'you seem'], ['parece', 's/he seems'],
        ['parecemos', 'we seem'], ['parecen', 'they seem'],
    ], [
        ['parecí', 'I seemed'], ['pareciste', 'you seemed'], ['pareció', 's/he seemed'],
        ['parecimos', 'we seemed'], ['parecieron', 'they seemed'],
    ], [
        ['parecía', 'I used to seem'], ['parecías', 'you used to seem'], ['parecía', 's/he used to seem'],
        ['parecíamos', 'we used to seem'], ['parecían', 'they used to seem'],
    ]),
    simpleVerb('acompañar', 'to accompany', [
        ['acompañar', 'to accompany'], ['acompañado', 'accompanied'], ['acompañando', 'accompanying'],
    ], [
        ['acompaño', 'I accompany'], ['acompañas', 'you accompany'], ['acompaña', 's/he accompanies'],
        ['acompañamos', 'we accompany'], ['acompañan', 'they accompany'],
    ], [
        ['acompañé', 'I accompanied'], ['acompañaste', 'you accompanied'], ['acompañó', 's/he accompanied'],
        ['acompañamos', 'we accompanied'], ['acompañaron', 'they accompanied'],
    ], [
        ['acompañaba', 'I used to accompany'], ['acompañabas', 'you used to accompany'], ['acompañaba', 's/he used to accompany'],
        ['acompañábamos', 'we used to accompany'], ['acompañaban', 'they used to accompany'],
    ]),
    simpleVerb('conversar', 'to converse, to chat', [
        ['conversar', 'to converse'], ['conversado', 'conversed'], ['conversando', 'conversing'],
    ], [
        ['converso', 'I converse'], ['conversas', 'you converse'], ['conversa', 's/he converses'],
        ['conversamos', 'we converse'], ['conversan', 'they converse'],
    ], [
        ['conversé', 'I conversed'], ['conversaste', 'you conversed'], ['conversó', 's/he conversed'],
        ['conversamos', 'we conversed'], ['conversaron', 'they conversed'],
    ], [
        ['conversaba', 'I used to converse'], ['conversabas', 'you used to converse'], ['conversaba', 's/he used to converse'],
        ['conversábamos', 'we used to converse'], ['conversaban', 'they used to converse'],
    ]),
    simpleVerb('apagar', 'to turn off, to extinguish', [
        ['apagar', 'to turn off'], ['apagado', 'turned off'], ['apagando', 'turning off'],
    ], [
        ['apago', 'I turn off'], ['apagas', 'you turn off'], ['apaga', 's/he turns off'],
        ['apagamos', 'we turn off'], ['apagan', 'they turn off'],
    ], [
        ['apagué', 'I turned off'], ['apagaste', 'you turned off'], ['apagó', 's/he turned off'],
        ['apagamos', 'we turned off'], ['apagaron', 'they turned off'],
    ], [
        ['apagaba', 'I used to turn off'], ['apagabas', 'you used to turn off'], ['apagaba', 's/he used to turn off'],
        ['apagábamos', 'we used to turn off'], ['apagaban', 'they used to turn off'],
    ]),
    simpleVerb('encender', 'to turn on, to light', [
        ['encender', 'to turn on'], ['encendido', 'turned on'], ['encendiendo', 'turning on'],
    ], [
        ['enciendo', 'I turn on'], ['enciendes', 'you turn on'], ['enciende', 's/he turns on'],
        ['encendemos', 'we turn on'], ['encienden', 'they turn on'],
    ], [
        ['encendí', 'I turned on'], ['encendiste', 'you turned on'], ['encendió', 's/he turned on'],
        ['encendimos', 'we turned on'], ['encendieron', 'they turned on'],
    ], [
        ['encendía', 'I used to turn on'], ['encendías', 'you used to turn on'], ['encendía', 's/he used to turn on'],
        ['encendíamos', 'we used to turn on'], ['encendían', 'they used to turn on'],
    ]),
    simpleVerb('deber', 'should, to owe, must', [
        ['deber', 'should, must'], ['debido', 'owed'], ['debiendo', 'owing'],
    ], [
        ['debo', 'I should'], ['debes', 'you should'], ['debe', 's/he should'],
        ['debemos', 'we should'], ['deben', 'they should'],
    ], [
        ['debí', 'I should have'], ['debiste', 'you should have'], ['debió', 's/he should have'],
        ['debimos', 'we should have'], ['debieron', 'they should have'],
    ], [
        ['debía', 'I was supposed to'], ['debías', 'you were supposed to'], ['debía', 's/he was supposed to'],
        ['debíamos', 'we were supposed to'], ['debían', 'they were supposed to'],
    ]),
    simpleVerb('doler', 'to hurt, to ache', [
        ['doler', 'to hurt'], ['dolido', 'hurt'], ['doliendo', 'hurting'],
    ], [
        ['me duele / me duelen', 'it hurts me'], ['te duele / te duelen', 'it hurts you'], ['le duele / le duelen', 's/he feels pain'],
        ['nos duele / nos duelen', 'it hurts us'], ['les duele / les duelen', 'it hurts them'],
    ], [
        ['me dolió / me dolieron', 'it hurt me'], ['te dolió / te dolieron', 'it hurt you'], ['le dolió / le dolieron', 's/he felt pain'],
        ['nos dolió / nos dolieron', 'it hurt us'], ['les dolió / les dolieron', 'it hurt them'],
    ], [
        ['me dolía / me dolían', 'it used to hurt me'], ['te dolía / te dolían', 'it used to hurt you'], ['le dolía / le dolían', 's/he used to feel pain'],
        ['nos dolía / nos dolían', 'it used to hurt us'], ['les dolía / les dolían', 'it used to hurt them'],
    ]),
    simpleVerb('descansar', 'to rest', [
        ['descansar', 'to rest'], ['descansado', 'rested'], ['descansando', 'resting'],
    ], [
        ['descanso', 'I rest'], ['descansas', 'you rest'], ['descansa', 's/he rests'],
        ['descansamos', 'we rest'], ['descansan', 'they rest'],
    ], [
        ['descansé', 'I rested'], ['descansaste', 'you rested'], ['descansó', 's/he rested'],
        ['descansamos', 'we rested'], ['descansaron', 'they rested'],
    ], [
        ['descansaba', 'I used to rest'], ['descansabas', 'you used to rest'], ['descansaba', 's/he used to rest'],
        ['descansábamos', 'we used to rest'], ['descansaban', 'they used to rest'],
    ]),
    simpleVerb('relajarse', 'to relax, to calm down', [
        ['relajarse', 'to relax'], ['relajado', 'relaxed'], ['relajando', 'relaxing'],
    ], [
        ['me relajo', 'I relax'], ['te relajas', 'you relax'], ['se relaja', 's/he relaxes'],
        ['nos relajamos', 'we relax'], ['se relajan', 'they relax'],
    ], [
        ['me relajé', 'I relaxed'], ['te relajaste', 'you relaxed'], ['se relajó', 's/he relaxed'],
        ['nos relajamos', 'we relaxed'], ['se relajaron', 'they relaxed'],
    ], [
        ['me relajaba', 'I used to relax'], ['te relajabas', 'you used to relax'], ['se relajaba', 's/he used to relax'],
        ['nos relajábamos', 'we used to relax'], ['se relajaban', 'they used to relax'],
    ]),
    simpleVerb('cuidar', 'to take care of, to look after', [
        ['cuidar', 'to take care of'], ['cuidado', 'taken care of'], ['cuidando', 'taking care of'],
    ], [
        ['cuido', 'I take care of'], ['cuidas', 'you take care of'], ['cuida', 's/he takes care of'],
        ['cuidamos', 'we take care of'], ['cuidan', 'they take care of'],
    ], [
        ['cuidé', 'I took care of'], ['cuidaste', 'you took care of'], ['cuidó', 's/he took care of'],
        ['cuidamos', 'we took care of'], ['cuidaron', 'they took care of'],
    ], [
        ['cuidaba', 'I used to take care of'], ['cuidabas', 'you used to take care of'], ['cuidaba', 's/he used to take care of'],
        ['cuidábamos', 'we used to take care of'], ['cuidaban', 'they used to take care of'],
    ]),
    simpleVerb('enviar', 'to send', [
        ['enviar', 'to send'], ['enviado', 'sent'], ['enviando', 'sending'],
    ], [
        ['envío', 'I send'], ['envías', 'you send'], ['envía', 's/he sends'],
        ['enviamos', 'we send'], ['envían', 'they send'],
    ], [
        ['envié', 'I sent'], ['enviaste', 'you sent'], ['envió', 's/he sent'],
        ['enviamos', 'we sent'], ['enviaron', 'they sent'],
    ], [
        ['enviaba', 'I used to send'], ['enviabas', 'you used to send'], ['enviaba', 's/he used to send'],
        ['enviábamos', 'we used to send'], ['enviaban', 'they used to send'],
    ]),
    simpleVerb('aprobar', 'to pass (an exam), to approve', [
        ['aprobar', 'to pass'], ['aprobado', 'passed'], ['aprobando', 'passing'],
    ], [
        ['apruebo', 'I pass'], ['apruebas', 'you pass'], ['aprueba', 's/he passes'],
        ['aprobamos', 'we pass'], ['aprueban', 'they pass'],
    ], [
        ['aprobé', 'I passed'], ['aprobaste', 'you passed'], ['aprobó', 's/he passed'],
        ['aprobamos', 'we passed'], ['aprobaron', 'they passed'],
    ], [
        ['aprobaba', 'I used to pass'], ['aprobabas', 'you used to pass'], ['aprobaba', 's/he used to pass'],
        ['aprobábamos', 'we used to pass'], ['aprobaban', 'they used to pass'],
    ]),
    simpleVerb('beber', 'to drink', [
        ['beber', 'to drink'], ['bebido', 'drunk'], ['bebiendo', 'drinking'],
    ], [
        ['bebo', 'I drink'], ['bebes', 'you drink'], ['bebe', 's/he drinks'],
        ['bebemos', 'we drink'], ['beben', 'they drink'],
    ], [
        ['bebí', 'I drank'], ['bebiste', 'you drank'], ['bebió', 's/he drank'],
        ['bebimos', 'we drank'], ['bebieron', 'they drank'],
    ], [
        ['bebía', 'I used to drink'], ['bebías', 'you used to drink'], ['bebía', 's/he used to drink'],
        ['bebíamos', 'we used to drink'], ['bebían', 'they used to drink'],
    ]),
    simpleVerb('mandar', 'to send, to order', [
        ['mandar', 'to send'], ['mandado', 'sent'], ['mandando', 'sending'],
    ], [
        ['mando', 'I send'], ['mandas', 'you send'], ['manda', 's/he sends'],
        ['mandamos', 'we send'], ['mandan', 'they send'],
    ], [
        ['mandé', 'I sent'], ['mandaste', 'you sent'], ['mandó', 's/he sent'],
        ['mandamos', 'we sent'], ['mandaron', 'they sent'],
    ], [
        ['mandaba', 'I used to send'], ['mandabas', 'you used to send'], ['mandaba', 's/he used to send'],
        ['mandábamos', 'we used to send'], ['mandaban', 'they used to send'],
    ]),
    simpleVerb('rezar', 'to pray', [
        ['rezar', 'to pray'], ['rezado', 'prayed'], ['rezando', 'praying'],
    ], [
        ['rezo', 'I pray'], ['rezas', 'you pray'], ['reza', 's/he prays'],
        ['rezamos', 'we pray'], ['rezan', 'they pray'],
    ], [
        ['recé', 'I prayed'], ['rezaste', 'you prayed'], ['rezó', 's/he prayed'],
        ['rezamos', 'we prayed'], ['rezaron', 'they prayed'],
    ], [
        ['rezaba', 'I used to pray'], ['rezabas', 'you used to pray'], ['rezaba', 's/he used to pray'],
        ['rezábamos', 'we used to pray'], ['rezaban', 'they used to pray'],
    ]),
    simpleVerb('planear', 'to plan', [
        ['planear', 'to plan'], ['planeado', 'planned'], ['planeando', 'planning'],
    ], [
        ['planeo', 'I plan'], ['planeas', 'you plan'], ['planea', 's/he plans'],
        ['planeamos', 'we plan'], ['planean', 'they plan'],
    ], [
        ['planeé', 'I planned'], ['planeaste', 'you planned'], ['planeó', 's/he planned'],
        ['planeamos', 'we planned'], ['planearon', 'they planned'],
    ], [
        ['planeaba', 'I used to plan'], ['planeabas', 'you used to plan'], ['planeaba', 's/he used to plan'],
        ['planeábamos', 'we used to plan'], ['planeaban', 'they used to plan'],
    ]),
    simpleVerb('reservar', 'to reserve, to book', [
        ['reservar', 'to reserve'], ['reservado', 'reserved'], ['reservando', 'reserving'],
    ], [
        ['reservo', 'I reserve'], ['reservas', 'you reserve'], ['reserva', 's/he reserves'],
        ['reservamos', 'we reserve'], ['reservan', 'they reserve'],
    ], [
        ['reservé', 'I reserved'], ['reservaste', 'you reserved'], ['reservó', 's/he reserved'],
        ['reservamos', 'we reserved'], ['reservaron', 'they reserved'],
    ], [
        ['reservaba', 'I used to reserve'], ['reservabas', 'you used to reserve'], ['reservaba', 's/he used to reserve'],
        ['reservábamos', 'we used to reserve'], ['reservaban', 'they used to reserve'],
    ]),
    simpleVerb('regresar', 'to return, to go back', [
        ['regresar', 'to return'], ['regresado', 'returned'], ['regresando', 'returning'],
    ], [
        ['regreso', 'I return'], ['regresas', 'you return'], ['regresa', 's/he returns'],
        ['regresamos', 'we return'], ['regresan', 'they return'],
    ], [
        ['regresé', 'I returned'], ['regresaste', 'you returned'], ['regresó', 's/he returned'],
        ['regresamos', 'we returned'], ['regresaron', 'they returned'],
    ], [
        ['regresaba', 'I used to return'], ['regresabas', 'you used to return'], ['regresaba', 's/he used to return'],
        ['regresábamos', 'we used to return'], ['regresaban', 'they used to return'],
    ]),
    simpleVerb('llorar', 'to cry', [
        ['llorar', 'to cry'], ['llorado', 'cried'], ['llorando', 'crying'],
    ], [
        ['lloro', 'I cry'], ['lloras', 'you cry'], ['llora', 's/he cries'],
        ['lloramos', 'we cry'], ['lloran', 'they cry'],
    ], [
        ['lloré', 'I cried'], ['lloraste', 'you cried'], ['lloró', 's/he cried'],
        ['lloramos', 'we cried'], ['lloraron', 'they cried'],
    ], [
        ['lloraba', 'I used to cry'], ['llorabas', 'you used to cry'], ['lloraba', 's/he used to cry'],
        ['llorábamos', 'we used to cry'], ['lloraban', 'they used to cry'],
    ]),
    simpleVerb('satisfacer', 'to satisfy', [
        ['satisfacer', 'to satisfy'], ['satisfecho', 'satisfied'], ['satisfaciendo', 'satisfying'],
    ], [
        ['satisfago', 'I satisfy'], ['satisfaces', 'you satisfy'], ['satisface', 's/he satisfies'],
        ['satisfacemos', 'we satisfy'], ['satisfacen', 'they satisfy'],
    ], [
        ['satisfice', 'I satisfied'], ['satisficiste', 'you satisfied'], ['satisfizo', 's/he satisfied'],
        ['satisficimos', 'we satisfied'], ['satisficieron', 'they satisfied'],
    ], [
        ['satisfacía', 'I used to satisfy'], ['satisfacías', 'you used to satisfy'], ['satisfacía', 's/he used to satisfy'],
        ['satisfacíamos', 'we used to satisfy'], ['satisfacían', 'they used to satisfy'],
    ]),
    simpleVerb('romper', 'to break', [
        ['romper', 'to break'], ['roto', 'broken'], ['rompiendo', 'breaking'],
    ], [
        ['rompo', 'I break'], ['rompes', 'you break'], ['rompe', 's/he breaks'],
        ['rompemos', 'we break'], ['rompen', 'they break'],
    ], [
        ['rompí', 'I broke'], ['rompiste', 'you broke'], ['rompió', 's/he broke'],
        ['rompimos', 'we broke'], ['rompieron', 'they broke'],
    ], [
        ['rompía', 'I used to break'], ['rompías', 'you used to break'], ['rompía', 's/he used to break'],
        ['rompíamos', 'we used to break'], ['rompían', 'they used to break'],
    ]),
    simpleVerb('pescar', 'to fish', [
        ['pescar', 'to fish'], ['pescado', 'fished'], ['pescando', 'fishing'],
    ], [
        ['pesco', 'I fish'], ['pescas', 'you fish'], ['pesca', 's/he fishes'],
        ['pescamos', 'we fish'], ['pescan', 'they fish'],
    ], [
        ['pesqué', 'I fished'], ['pescaste', 'you fished'], ['pescó', 's/he fished'],
        ['pescamos', 'we fished'], ['pescaron', 'they fished'],
    ], [
        ['pescaba', 'I used to fish'], ['pescabas', 'you used to fish'], ['pescaba', 's/he used to fish'],
        ['pescábamos', 'we used to fish'], ['pescaban', 'they used to fish'],
    ]),
    simpleVerb('reparar', 'to repair', [
        ['reparar', 'to repair'], ['reparado', 'repaired'], ['reparando', 'repairing'],
    ], [
        ['reparo', 'I repair'], ['reparas', 'you repair'], ['repara', 's/he repairs'],
        ['reparamos', 'we repair'], ['reparan', 'they repair'],
    ], [
        ['reparé', 'I repaired'], ['reparaste', 'you repaired'], ['reparó', 's/he repaired'],
        ['reparamos', 'we repaired'], ['repararon', 'they repaired'],
    ], [
        ['reparaba', 'I used to repair'], ['reparabas', 'you used to repair'], ['reparaba', 's/he used to repair'],
        ['reparábamos', 'we used to repair'], ['reparaban', 'they used to repair'],
    ]),
    simpleVerb('asar', 'to roast, to grill', [
        ['asar', 'to roast'], ['asado', 'roasted'], ['asando', 'roasting'],
    ], [
        ['aso', 'I roast'], ['asas', 'you roast'], ['asa', 's/he roasts'],
        ['asamos', 'we roast'], ['asan', 'they roast'],
    ], [
        ['asé', 'I roasted'], ['asaste', 'you roasted'], ['asó', 's/he roasted'],
        ['asamos', 'we roasted'], ['asaron', 'they roasted'],
    ], [
        ['asaba', 'I used to roast'], ['asabas', 'you used to roast'], ['asaba', 's/he used to roast'],
        ['asábamos', 'we used to roast'], ['asaban', 'they used to roast'],
    ]),
    simpleVerb('repetir', 'to repeat', [
        ['repetir', 'to repeat'], ['repetido', 'repeated'], ['repitiendo', 'repeating'],
    ], [
        ['repito', 'I repeat'], ['repites', 'you repeat'], ['repite', 's/he repeats'],
        ['repetimos', 'we repeat'], ['repiten', 'they repeat'],
    ], [
        ['repetí', 'I repeated'], ['repetiste', 'you repeated'], ['repitió', 's/he repeated'],
        ['repetimos', 'we repeated'], ['repitieron', 'they repeated'],
    ], [
        ['repetía', 'I used to repeat'], ['repetías', 'you used to repeat'], ['repetía', 's/he used to repeat'],
        ['repetíamos', 'we used to repeat'], ['repetían', 'they used to repeat'],
    ]),
    simpleVerb('completar', 'to complete', [
        ['completar', 'to complete'], ['completado', 'completed'], ['completando', 'completing'],
    ], [
        ['completo', 'I complete'], ['completas', 'you complete'], ['completa', 's/he completes'],
        ['completamos', 'we complete'], ['completan', 'they complete'],
    ], [
        ['completé', 'I completed'], ['completaste', 'you completed'], ['completó', 's/he completed'],
        ['completamos', 'we completed'], ['completaron', 'they completed'],
    ], [
        ['completaba', 'I used to complete'], ['completabas', 'you used to complete'], ['completaba', 's/he used to complete'],
        ['completábamos', 'we used to complete'], ['completaban', 'they used to complete'],
    ]),
    simpleVerb('decidir', 'to decide', [
        ['decidir', 'to decide'], ['decidido', 'decided'], ['decidiendo', 'deciding'],
    ], [
        ['decido', 'I decide'], ['decides', 'you decide'], ['decide', 's/he decides'],
        ['decidimos', 'we decide'], ['deciden', 'they decide'],
    ], [
        ['decidí', 'I decided'], ['decidiste', 'you decided'], ['decidió', 's/he decided'],
        ['decidimos', 'we decided'], ['decidieron', 'they decided'],
    ], [
        ['decidía', 'I used to decide'], ['decidías', 'you used to decide'], ['decidía', 's/he used to decide'],
        ['decidíamos', 'we used to decide'], ['decidían', 'they used to decide'],
    ]),
    simpleVerb('preparar', 'to prepare', [
        ['preparar', 'to prepare'], ['preparado', 'prepared'], ['preparando', 'preparing'],
    ], [
        ['preparo', 'I prepare'], ['preparas', 'you prepare'], ['prepara', 's/he prepares'],
        ['preparamos', 'we prepare'], ['preparan', 'they prepare'],
    ], [
        ['preparé', 'I prepared'], ['preparaste', 'you prepared'], ['preparó', 's/he prepared'],
        ['preparamos', 'we prepared'], ['prepararon', 'they prepared'],
    ], [
        ['preparaba', 'I used to prepare'], ['preparabas', 'you used to prepare'], ['preparaba', 's/he used to prepare'],
        ['preparábamos', 'we used to prepare'], ['preparaban', 'they used to prepare'],
    ]),
    simpleVerb('reunir', 'to gather, to meet, to reunite', [
        ['reunir', 'to gather'], ['reunido', 'gathered'], ['reuniendo', 'gathering'],
    ], [
        ['reúno', 'I gather'], ['reúnes', 'you gather'], ['reúne', 's/he gathers'],
        ['reunimos', 'we gather'], ['reúnen', 'they gather'],
    ], [
        ['reuní', 'I gathered'], ['reuniste', 'you gathered'], ['reunió', 's/he gathered'],
        ['reunimos', 'we gathered'], ['reunieron', 'they gathered'],
    ], [
        ['reunía', 'I used to gather'], ['reunías', 'you used to gather'], ['reunía', 's/he used to gather'],
        ['reuníamos', 'we used to gather'], ['reunían', 'they used to gather'],
    ]),
    simpleVerb('gastar', 'to spend', [
        ['gastar', 'to spend'], ['gastado', 'spent'], ['gastando', 'spending'],
    ], [
        ['gasto', 'I spend'], ['gastas', 'you spend'], ['gasta', 's/he spends'],
        ['gastamos', 'we spend'], ['gastan', 'they spend'],
    ], [
        ['gasté', 'I spent'], ['gastaste', 'you spent'], ['gastó', 's/he spent'],
        ['gastamos', 'we spent'], ['gastaron', 'they spent'],
    ], [
        ['gastaba', 'I used to spend'], ['gastabas', 'you used to spend'], ['gastaba', 's/he used to spend'],
        ['gastábamos', 'we used to spend'], ['gastaban', 'they used to spend'],
    ]),
    simpleVerb('practicar', 'to practice', [
        ['practicar', 'to practice'], ['practicado', 'practiced'], ['practicando', 'practicing'],
    ], [
        ['practico', 'I practice'], ['practicas', 'you practice'], ['practica', 's/he practices'],
        ['practicamos', 'we practice'], ['practican', 'they practice'],
    ], [
        ['practiqué', 'I practiced'], ['practicaste', 'you practiced'], ['practicó', 's/he practiced'],
        ['practicamos', 'we practiced'], ['practicaron', 'they practiced'],
    ], [
        ['practicaba', 'I used to practice'], ['practicabas', 'you used to practice'], ['practicaba', 's/he used to practice'],
        ['practicábamos', 'we used to practice'], ['practicaban', 'they used to practice'],
    ]),
    simpleVerb('robar', 'to steal, to rob', [
        ['robar', 'to steal'], ['robado', 'stolen'], ['robando', 'stealing'],
    ], [
        ['robo', 'I steal'], ['robas', 'you steal'], ['roba', 's/he steals'],
        ['robamos', 'we steal'], ['roban', 'they steal'],
    ], [
        ['robé', 'I stole'], ['robaste', 'you stole'], ['robó', 's/he stole'],
        ['robamos', 'we stole'], ['robaron', 'they stole'],
    ], [
        ['robaba', 'I used to steal'], ['robabas', 'you used to steal'], ['robaba', 's/he used to steal'],
        ['robábamos', 'we used to steal'], ['robaban', 'they used to steal'],
    ]),
    simpleVerb('crecer', 'to grow, to grow up', [
        ['crecer', 'to grow'], ['crecido', 'grown'], ['creciendo', 'growing'],
    ], [
        ['crezco', 'I grow'], ['creces', 'you grow'], ['crece', 's/he grows'],
        ['crecemos', 'we grow'], ['crecen', 'they grow'],
    ], [
        ['crecí', 'I grew'], ['creciste', 'you grew'], ['creció', 's/he grew'],
        ['crecimos', 'we grew'], ['crecieron', 'they grew'],
    ], [
        ['crecía', 'I used to grow'], ['crecías', 'you used to grow'], ['crecía', 's/he used to grow'],
        ['crecíamos', 'we used to grow'], ['crecían', 'they used to grow'],
    ]),
    simpleVerb('causar', 'to cause', [
        ['causar', 'to cause'], ['causado', 'caused'], ['causando', 'causing'],
    ], [
        ['causo', 'I cause'], ['causas', 'you cause'], ['causa', 's/he causes'],
        ['causamos', 'we cause'], ['causan', 'they cause'],
    ], [
        ['causé', 'I caused'], ['causaste', 'you caused'], ['causó', 's/he caused'],
        ['causamos', 'we caused'], ['causaron', 'they caused'],
    ], [
        ['causaba', 'I used to cause'], ['causabas', 'you used to cause'], ['causaba', 's/he used to cause'],
        ['causábamos', 'we used to cause'], ['causaban', 'they used to cause'],
    ]),
    simpleVerb('descargar', 'to download, to unload', [
        ['descargar', 'to download'], ['descargado', 'downloaded'], ['descargando', 'downloading'],
    ], [
        ['descargo', 'I download'], ['descargas', 'you download'], ['descarga', 's/he downloads'],
        ['descargamos', 'we download'], ['descargan', 'they download'],
    ], [
        ['descargué', 'I downloaded'], ['descargaste', 'you downloaded'], ['descargó', 's/he downloaded'],
        ['descargamos', 'we downloaded'], ['descargaron', 'they downloaded'],
    ], [
        ['descargaba', 'I used to download'], ['descargabas', 'you used to download'], ['descargaba', 's/he used to download'],
        ['descargábamos', 'we used to download'], ['descargaban', 'they used to download'],
    ]),
    simpleVerb('copiar', 'to copy', [
        ['copiar', 'to copy'], ['copiado', 'copied'], ['copiando', 'copying'],
    ], [
        ['copio', 'I copy'], ['copias', 'you copy'], ['copia', 's/he copies'],
        ['copiamos', 'we copy'], ['copian', 'they copy'],
    ], [
        ['copié', 'I copied'], ['copiaste', 'you copied'], ['copió', 's/he copied'],
        ['copiamos', 'we copied'], ['copiaron', 'they copied'],
    ], [
        ['copiaba', 'I used to copy'], ['copiabas', 'you used to copy'], ['copiaba', 's/he used to copy'],
        ['copiábamos', 'we used to copy'], ['copiaban', 'they used to copy'],
    ]),
    simpleVerb('soler', 'to tend to (do), to usually (do)', [
        ['soler', 'to tend to'], ['solido', 'tended to'], ['soliendo', 'tending to'],
    ], [
        ['suelo', 'I usually'], ['sueles', 'you usually'], ['suele', 's/he usually'],
        ['solemos', 'we usually'], ['suelen', 'they usually'],
    ], [
        ['solí', 'I tended to'], ['soliste', 'you tended to'], ['solió', 's/he tended to'],
        ['solimos', 'we tended to'], ['solieron', 'they tended to'],
    ], [
        ['solía', 'I used to'], ['solías', 'you used to'], ['solía', 's/he used to'],
        ['solíamos', 'we used to'], ['solían', 'they used to'],
    ]),
    simpleVerb('mudarse', 'to move (house), to relocate', [
        ['mudarse', 'to move'], ['mudado', 'moved'], ['mudando', 'moving'],
    ], [
        ['me mudo', 'I move'], ['te mudas', 'you move'], ['se muda', 's/he moves'],
        ['nos mudamos', 'we move'], ['se mudan', 'they move'],
    ], [
        ['me mudé', 'I moved'], ['te mudaste', 'you moved'], ['se mudó', 's/he moved'],
        ['nos mudamos', 'we moved'], ['se mudaron', 'they moved'],
    ], [
        ['me mudaba', 'I used to move'], ['te mudabas', 'you used to move'], ['se mudaba', 's/he used to move'],
        ['nos mudábamos', 'we used to move'], ['se mudaban', 'they used to move'],
    ]),
    simpleVerb('colgar', 'to hang, to hang up', [
        ['colgar', 'to hang'], ['colgado', 'hung'], ['colgando', 'hanging'],
    ], [
        ['cuelgo', 'I hang'], ['cuelgas', 'you hang'], ['cuelga', 's/he hangs'],
        ['colgamos', 'we hang'], ['cuelgan', 'they hang'],
    ], [
        ['colgué', 'I hung'], ['colgaste', 'you hung'], ['colgó', 's/he hung'],
        ['colgamos', 'we hung'], ['colgaron', 'they hung'],
    ], [
        ['colgaba', 'I used to hang'], ['colgabas', 'you used to hang'], ['colgaba', 's/he used to hang'],
        ['colgábamos', 'we used to hang'], ['colgaban', 'they used to hang'],
    ]),
    simpleVerb('amueblar', 'to furnish', [
        ['amueblar', 'to furnish'], ['amueblado', 'furnished'], ['amueblando', 'furnishing'],
    ], [
        ['amueblo', 'I furnish'], ['amueblas', 'you furnish'], ['amuebla', 's/he furnishes'],
        ['amueblamos', 'we furnish'], ['amueblan', 'they furnish'],
    ], [
        ['amueblé', 'I furnished'], ['amueblaste', 'you furnished'], ['amuebló', 's/he furnished'],
        ['amueblamos', 'we furnished'], ['amueblaron', 'they furnished'],
    ], [
        ['amueblaba', 'I used to furnish'], ['amueblabas', 'you used to furnish'], ['amueblaba', 's/he used to furnish'],
        ['amueblábamos', 'we used to furnish'], ['amueblaban', 'they used to furnish'],
    ]),
    simpleVerb('mostrar', 'to show', [
        ['mostrar', 'to show'], ['mostrado', 'shown'], ['mostrando', 'showing'],
    ], [
        ['muestro', 'I show'], ['muestras', 'you show'], ['muestra', 's/he shows'],
        ['mostramos', 'we show'], ['muestran', 'they show'],
    ], [
        ['mostré', 'I showed'], ['mostraste', 'you showed'], ['mostró', 's/he showed'],
        ['mostramos', 'we showed'], ['mostraron', 'they showed'],
    ], [
        ['mostraba', 'I used to show'], ['mostrabas', 'you used to show'], ['mostraba', 's/he used to show'],
        ['mostrábamos', 'we used to show'], ['mostraban', 'they used to show'],
    ]),
    simpleVerb('contratar', 'to hire, to contract', [
        ['contratar', 'to hire'], ['contratado', 'hired'], ['contratando', 'hiring'],
    ], [
        ['contrato', 'I hire'], ['contratas', 'you hire'], ['contrata', 's/he hires'],
        ['contratamos', 'we hire'], ['contratan', 'they hire'],
    ], [
        ['contraté', 'I hired'], ['contrataste', 'you hired'], ['contrató', 's/he hired'],
        ['contratamos', 'we hired'], ['contrataron', 'they hired'],
    ], [
        ['contrataba', 'I used to hire'], ['contratabas', 'you used to hire'], ['contrataba', 's/he used to hire'],
        ['contratábamos', 'we used to hire'], ['contrataban', 'they used to hire'],
    ]),
    simpleVerb('vender', 'to sell', [
        ['vender', 'to sell'], ['vendido', 'sold'], ['vendiendo', 'selling'],
    ], [
        ['vendo', 'I sell'], ['vendes', 'you sell'], ['vende', 's/he sells'],
        ['vendemos', 'we sell'], ['venden', 'they sell'],
    ], [
        ['vendí', 'I sold'], ['vendiste', 'you sold'], ['vendió', 's/he sold'],
        ['vendimos', 'we sold'], ['vendieron', 'they sold'],
    ], [
        ['vendía', 'I used to sell'], ['vendías', 'you used to sell'], ['vendía', 's/he used to sell'],
        ['vendíamos', 'we used to sell'], ['vendían', 'they used to sell'],
    ]),
    simpleVerb('decorar', 'to decorate', [
        ['decorar', 'to decorate'], ['decorado', 'decorated'], ['decorando', 'decorating'],
    ], [
        ['decoro', 'I decorate'], ['decoras', 'you decorate'], ['decora', 's/he decorates'],
        ['decoramos', 'we decorate'], ['decoran', 'they decorate'],
    ], [
        ['decoré', 'I decorated'], ['decoraste', 'you decorated'], ['decoró', 's/he decorated'],
        ['decoramos', 'we decorated'], ['decoraron', 'they decorated'],
    ], [
        ['decoraba', 'I used to decorate'], ['decorabas', 'you used to decorate'], ['decoraba', 's/he used to decorate'],
        ['decorábamos', 'we used to decorate'], ['decoraban', 'they used to decorate'],
    ]),
    simpleVerb('estresar', 'to stress (out)', [
        ['estresar', 'to stress'], ['estresado', 'stressed'], ['estresando', 'stressing'],
    ], [
        ['estreso', 'I stress'], ['estresas', 'you stress'], ['estresa', 's/he stresses'],
        ['estresamos', 'we stress'], ['estresan', 'they stress'],
    ], [
        ['estresé', 'I stressed'], ['estresaste', 'you stressed'], ['estresó', 's/he stressed'],
        ['estresamos', 'we stressed'], ['estresaron', 'they stressed'],
    ], [
        ['estresaba', 'I used to stress'], ['estresabas', 'you used to stress'], ['estresaba', 's/he used to stress'],
        ['estresábamos', 'we used to stress'], ['estresaban', 'they used to stress'],
    ]),
    simpleVerb('vaciar', 'to empty', [
        ['vaciar', 'to empty'], ['vaciado', 'emptied'], ['vaciando', 'emptying'],
    ], [
        ['vacío', 'I empty'], ['vacías', 'you empty'], ['vacía', 's/he empties'],
        ['vaciamos', 'we empty'], ['vacían', 'they empty'],
    ], [
        ['vacié', 'I emptied'], ['vaciaste', 'you emptied'], ['vació', 's/he emptied'],
        ['vaciamos', 'we emptied'], ['vaciaron', 'they emptied'],
    ], [
        ['vaciaba', 'I used to empty'], ['vaciabas', 'you used to empty'], ['vaciaba', 's/he used to empty'],
        ['vaciábamos', 'we used to empty'], ['vaciaban', 'they used to empty'],
    ]),
    simpleVerb('repartir', 'to distribute, to hand out', [
        ['repartir', 'to distribute'], ['repartido', 'distributed'], ['repartiendo', 'distributing'],
    ], [
        ['reparto', 'I distribute'], ['repartes', 'you distribute'], ['reparte', 's/he distributes'],
        ['repartimos', 'we distribute'], ['reparten', 'they distribute'],
    ], [
        ['repartí', 'I distributed'], ['repartiste', 'you distributed'], ['repartió', 's/he distributed'],
        ['repartimos', 'we distributed'], ['repartieron', 'they distributed'],
    ], [
        ['repartía', 'I used to distribute'], ['repartías', 'you used to distribute'], ['repartía', 's/he used to distribute'],
        ['repartíamos', 'we used to distribute'], ['repartían', 'they used to distribute'],
    ]),
    simpleVerb('requerir', 'to require', [
        ['requerir', 'to require'], ['requerido', 'required'], ['requiriendo', 'requiring'],
    ], [
        ['requiero', 'I require'], ['requieres', 'you require'], ['requiere', 's/he requires'],
        ['requerimos', 'we require'], ['requieren', 'they require'],
    ], [
        ['requerí', 'I required'], ['requeriste', 'you required'], ['requirió', 's/he required'],
        ['requerimos', 'we required'], ['requirieron', 'they required'],
    ], [
        ['requería', 'I used to require'], ['requerías', 'you used to require'], ['requería', 's/he used to require'],
        ['requeríamos', 'we used to require'], ['requerían', 'they used to require'],
    ]),
    simpleVerb('ceder', 'to yield, to give in, to assign, to transfer', [
        ['ceder', 'to yield'], ['cedido', 'yielded'], ['cediendo', 'yielding'],
    ], [
        ['cedo', 'I yield'], ['cedes', 'you yield'], ['cede', 's/he yields'],
        ['cedemos', 'we yield'], ['ceden', 'they yield'],
    ], [
        ['cedí', 'I yielded'], ['cediste', 'you yielded'], ['cedió', 's/he yielded'],
        ['cedimos', 'we yielded'], ['cedieron', 'they yielded'],
    ], [
        ['cedía', 'I used to yield'], ['cedías', 'you used to yield'], ['cedía', 's/he used to yield'],
        ['cedíamos', 'we used to yield'], ['cedían', 'they used to yield'],
    ]),
    simpleVerb('pesarse', 'to weigh (oneself)', [
        ['pesarse', 'to weigh oneself'], ['pesado', 'weighed'], ['pesando', 'weighing'],
    ], [
        ['me peso', 'I weigh myself'], ['te pesas', 'you weigh yourself'], ['se pesa', 's/he weighs her/himself'],
        ['nos pesamos', 'we weigh ourselves'], ['se pesan', 'they weigh themselves'],
    ], [
        ['me pesé', 'I weighed myself'], ['te pesaste', 'you weighed yourself'], ['se pesó', 's/he weighed her/himself'],
        ['nos pesamos', 'we weighed ourselves'], ['se pesaron', 'they weighed themselves'],
    ], [
        ['me pesaba', 'I used to weigh myself'], ['te pesabas', 'you used to weigh yourself'], ['se pesaba', 's/he used to weigh her/himself'],
        ['nos pesábamos', 'we used to weigh ourselves'], ['se pesaban', 'they used to weigh themselves'],
    ]),
    simpleVerb('respetar', 'to respect', [
        ['respetar', 'to respect'], ['respetado', 'respected'], ['respetando', 'respecting'],
    ], [
        ['respeto', 'I respect'], ['respetas', 'you respect'], ['respeta', 's/he respects'],
        ['respetamos', 'we respect'], ['respetan', 'they respect'],
    ], [
        ['respeté', 'I respected'], ['respetaste', 'you respected'], ['respetó', 's/he respected'],
        ['respetamos', 'we respected'], ['respetaron', 'they respected'],
    ], [
        ['respetaba', 'I used to respect'], ['respetabas', 'you used to respect'], ['respetaba', 's/he used to respect'],
        ['respetábamos', 'we used to respect'], ['respetaban', 'they used to respect'],
    ]),
    simpleVerb('arreglar', 'to fix, to mend, to arrange, to repair', [
        ['arreglar', 'to fix'], ['arreglado', 'fixed'], ['arreglando', 'fixing'],
    ], [
        ['arreglo', 'I fix'], ['arreglas', 'you fix'], ['arregla', 's/he fixes'],
        ['arreglamos', 'we fix'], ['arreglan', 'they fix'],
    ], [
        ['arreglé', 'I fixed'], ['arreglaste', 'you fixed'], ['arregló', 's/he fixed'],
        ['arreglamos', 'we fixed'], ['arreglaron', 'they fixed'],
    ], [
        ['arreglaba', 'I used to fix'], ['arreglabas', 'you used to fix'], ['arreglaba', 's/he used to fix'],
        ['arreglábamos', 'we used to fix'], ['arreglaban', 'they used to fix'],
    ]),
    simpleVerb('acercarse', 'to approach, to come closer, to get closer', [
        ['acercarse', 'to approach'], ['acercado', 'approached'], ['acercando', 'approaching'],
    ], [
        ['me acerco', 'I approach'], ['te acercas', 'you approach'], ['se acerca', 's/he approaches'],
        ['nos acercamos', 'we approach'], ['se acercan', 'they approach'],
    ], [
        ['me acerqué', 'I approached'], ['te acercaste', 'you approached'], ['se acercó', 's/he approached'],
        ['nos acercamos', 'we approached'], ['se acercaron', 'they approached'],
    ], [
        ['me acercaba', 'I used to approach'], ['te acercabas', 'you used to approach'], ['se acercaba', 's/he used to approach'],
        ['nos acercábamos', 'we used to approach'], ['se acercaban', 'they used to approach'],
    ]),
    simpleVerb('esconder', 'to hide', [
        ['esconder', 'to hide'], ['escondido', 'hidden'], ['escondiendo', 'hiding'],
    ], [
        ['escondo', 'I hide'], ['escondes', 'you hide'], ['esconde', 's/he hides'],
        ['escondemos', 'we hide'], ['esconden', 'they hide'],
    ], [
        ['escondí', 'I hid'], ['escondiste', 'you hid'], ['escondió', 's/he hid'],
        ['escondimos', 'we hid'], ['escondieron', 'they hid'],
    ], [
        ['escondía', 'I used to hide'], ['escondías', 'you used to hide'], ['escondía', 's/he used to hide'],
        ['escondíamos', 'we used to hide'], ['escondían', 'they used to hide'],
    ]),
    simpleVerb('convenir', 'to suit, to be advisable, to be in one\'s interest, to agree', [
        ['convenir', 'to suit'], ['convenido', 'agreed'], ['conviniendo', 'suiting'],
    ], [
        ['convengo', 'I suit'], ['convienes', 'you suit'], ['conviene', 'it suits'],
        ['convenimos', 'we agree'], ['convienen', 'they suit'],
    ], [
        ['convine', 'I agreed'], ['conviniste', 'you agreed'], ['convino', 'it suited'],
        ['convinimos', 'we agreed'], ['convinieron', 'they agreed'],
    ], [
        ['convenía', 'I used to suit'], ['convenías', 'you used to suit'], ['convenía', 'it used to suit'],
        ['conveníamos', 'we used to agree'], ['convenían', 'they used to suit'],
    ]),
    simpleVerb('depositar', 'to deposit', [
        ['depositar', 'to deposit'], ['depositado', 'deposited'], ['depositando', 'depositing'],
    ], [
        ['deposito', 'I deposit'], ['depositas', 'you deposit'], ['deposita', 's/he deposits'],
        ['depositamos', 'we deposit'], ['depositan', 'they deposit'],
    ], [
        ['deposité', 'I deposited'], ['depositaste', 'you deposited'], ['depositó', 's/he deposited'],
        ['depositamos', 'we deposited'], ['depositaron', 'they deposited'],
    ], [
        ['depositaba', 'I used to deposit'], ['depositabas', 'you used to deposit'], ['depositaba', 's/he used to deposit'],
        ['depositábamos', 'we used to deposit'], ['depositaban', 'they used to deposit'],
    ]),
    simpleVerb('patinar', 'to skate', [
        ['patinar', 'to skate'], ['patinado', 'skated'], ['patinando', 'skating'],
    ], [
        ['patino', 'I skate'], ['patinas', 'you skate'], ['patina', 's/he skates'],
        ['patinamos', 'we skate'], ['patinan', 'they skate'],
    ], [
        ['patiné', 'I skated'], ['patinaste', 'you skated'], ['patinó', 's/he skated'],
        ['patinamos', 'we skated'], ['patinaron', 'they skated'],
    ], [
        ['patinaba', 'I used to skate'], ['patinabas', 'you used to skate'], ['patinaba', 's/he used to skate'],
        ['patinábamos', 'we used to skate'], ['patinaban', 'they used to skate'],
    ]),
    simpleVerb('nadar', 'to swim', [
        ['nadar', 'to swim'], ['nadado', 'swum'], ['nadando', 'swimming'],
    ], [
        ['nado', 'I swim'], ['nadas', 'you swim'], ['nada', 's/he swims'],
        ['nadamos', 'we swim'], ['nadan', 'they swim'],
    ], [
        ['nadé', 'I swam'], ['nadaste', 'you swam'], ['nadó', 's/he swam'],
        ['nadamos', 'we swam'], ['nadaron', 'they swam'],
    ], [
        ['nadaba', 'I used to swim'], ['nadabas', 'you used to swim'], ['nadaba', 's/he used to swim'],
        ['nadábamos', 'we used to swim'], ['nadaban', 'they used to swim'],
    ]),
    simpleVerb('intentar', 'to try, to attempt', [
        ['intentar', 'to try'], ['intentado', 'tried'], ['intentando', 'trying'],
    ], [
        ['intento', 'I try'], ['intentas', 'you try'], ['intenta', 's/he tries'],
        ['intentamos', 'we try'], ['intentan', 'they try'],
    ], [
        ['intenté', 'I tried'], ['intentaste', 'you tried'], ['intentó', 's/he tried'],
        ['intentamos', 'we tried'], ['intentaron', 'they tried'],
    ], [
        ['intentaba', 'I used to try'], ['intentabas', 'you used to try'], ['intentaba', 's/he used to try'],
        ['intentábamos', 'we used to try'], ['intentaban', 'they used to try'],
    ]),
    simpleVerb('entrenar', 'to train, to work out', [
        ['entrenar', 'to train'], ['entrenado', 'trained'], ['entrenando', 'training'],
    ], [
        ['entreno', 'I train'], ['entrenas', 'you train'], ['entrena', 's/he trains'],
        ['entrenamos', 'we train'], ['entrenan', 'they train'],
    ], [
        ['entrené', 'I trained'], ['entrenaste', 'you trained'], ['entrenó', 's/he trained'],
        ['entrenamos', 'we trained'], ['entrenaron', 'they trained'],
    ], [
        ['entrenaba', 'I used to train'], ['entrenabas', 'you used to train'], ['entrenaba', 's/he used to train'],
        ['entrenábamos', 'we used to train'], ['entrenaban', 'they used to train'],
    ]),
    simpleVerb('congelar', 'to freeze', [
        ['congelar', 'to freeze'], ['congelado', 'frozen'], ['congelando', 'freezing'],
    ], [
        ['congelo', 'I freeze'], ['congelas', 'you freeze'], ['congela', 's/he freezes'],
        ['congelamos', 'we freeze'], ['congelan', 'they freeze'],
    ], [
        ['congelé', 'I froze'], ['congelaste', 'you froze'], ['congeló', 's/he froze'],
        ['congelamos', 'we froze'], ['congelaron', 'they froze'],
    ], [
        ['congelaba', 'I used to freeze'], ['congelabas', 'you used to freeze'], ['congelaba', 's/he used to freeze'],
        ['congelábamos', 'we used to freeze'], ['congelaban', 'they used to freeze'],
    ]),
    simpleVerb('confundirse', 'to get confused, to mix things up', [
        ['confundirse', 'to get confused'], ['confundido', 'confused'], ['confundiendo', 'confusing'],
    ], [
        ['me confundo', 'I get confused'], ['te confundes', 'you get confused'], ['se confunde', 's/he gets confused'],
        ['nos confundimos', 'we get confused'], ['se confunden', 'they get confused'],
    ], [
        ['me confundí', 'I got confused'], ['te confundiste', 'you got confused'], ['se confundió', 's/he got confused'],
        ['nos confundimos', 'we got confused'], ['se confundieron', 'they got confused'],
    ], [
        ['me confundía', 'I used to get confused'], ['te confundías', 'you used to get confused'], ['se confundía', 's/he used to get confused'],
        ['nos confundíamos', 'we used to get confused'], ['se confundían', 'they used to get confused'],
    ]),
    simpleVerb('apurar', 'to hurry, to finish, to rush', [
        ['apurar', 'to hurry'], ['apurado', 'hurried'], ['apurando', 'hurrying'],
    ], [
        ['apuro', 'I hurry'], ['apuras', 'you hurry'], ['apura', 's/he hurries'],
        ['apuramos', 'we hurry'], ['apuran', 'they hurry'],
    ], [
        ['apuré', 'I hurried'], ['apuraste', 'you hurried'], ['apuró', 's/he hurried'],
        ['apuramos', 'we hurried'], ['apuraron', 'they hurried'],
    ], [
        ['apuraba', 'I used to hurry'], ['apurabas', 'you used to hurry'], ['apuraba', 's/he used to hurry'],
        ['apurábamos', 'we used to hurry'], ['apuraban', 'they used to hurry'],
    ]),
    simpleVerb('apurarse', 'to hurry up', [
        ['apurarse', 'to hurry up'], ['apurado', 'hurried'], ['apurándose', 'hurrying up'],
    ], [
        ['me apuro', 'I hurry up'], ['te apuras', 'you hurry up'], ['se apura', 's/he hurries up'],
        ['nos apuramos', 'we hurry up'], ['se apuran', 'they hurry up'],
    ], [
        ['me apuré', 'I hurried up'], ['te apuraste', 'you hurried up'], ['se apuró', 's/he hurried up'],
        ['nos apuramos', 'we hurried up'], ['se apuraron', 'they hurried up'],
    ], [
        ['me apuraba', 'I used to hurry up'], ['te apurabas', 'you used to hurry up'], ['se apuraba', 's/he used to hurry up'],
        ['nos apurábamos', 'we used to hurry up'], ['se apuraban', 'they used to hurry up'],
    ]),
    simpleVerb('dañar', 'to damage, to harm', [
        ['dañar', 'to damage'], ['dañado', 'damaged'], ['dañando', 'damaging'],
    ], [
        ['daño', 'I damage'], ['dañas', 'you damage'], ['daña', 's/he damages'],
        ['dañamos', 'we damage'], ['dañan', 'they damage'],
    ], [
        ['dañé', 'I damaged'], ['dañaste', 'you damaged'], ['dañó', 's/he damaged'],
        ['dañamos', 'we damaged'], ['dañaron', 'they damaged'],
    ], [
        ['dañaba', 'I used to damage'], ['dañabas', 'you used to damage'], ['dañaba', 's/he used to damage'],
        ['dañábamos', 'we used to damage'], ['dañaban', 'they used to damage'],
    ]),
    simpleVerb('sonreír', 'to smile', [
        ['sonreír', 'to smile'], ['sonreído', 'smiled'], ['sonriendo', 'smiling'],
    ], [
        ['sonrío', 'I smile'], ['sonríes', 'you smile'], ['sonríe', 's/he smiles'],
        ['sonreímos', 'we smile'], ['sonríen', 'they smile'],
    ], [
        ['sonreí', 'I smiled'], ['sonreíste', 'you smiled'], ['sonrió', 's/he smiled'],
        ['sonreímos', 'we smiled'], ['sonrieron', 'they smiled'],
    ], [
        ['sonreía', 'I used to smile'], ['sonreías', 'you used to smile'], ['sonreía', 's/he used to smile'],
        ['sonreíamos', 'we used to smile'], ['sonreían', 'they used to smile'],
    ]),
    simpleVerb('quitar', 'to take away, to remove, to take from', [
        ['quitar', 'to remove'], ['quitado', 'removed'], ['quitando', 'removing'],
    ], [
        ['quito', 'I remove'], ['quitas', 'you remove'], ['quita', 's/he removes'],
        ['quitamos', 'we remove'], ['quitan', 'they remove'],
    ], [
        ['quité', 'I removed'], ['quitaste', 'you removed'], ['quitó', 's/he removed'],
        ['quitamos', 'we removed'], ['quitaron', 'they removed'],
    ], [
        ['quitaba', 'I used to remove'], ['quitabas', 'you used to remove'], ['quitaba', 's/he used to remove'],
        ['quitábamos', 'we used to remove'], ['quitaban', 'they used to remove'],
    ]),
    simpleVerb('tirar', 'to throw, to throw away, to drop, to shoot, to pull', [
        ['tirar', 'to throw'], ['tirado', 'thrown'], ['tirando', 'throwing'],
    ], [
        ['tiro', 'I throw'], ['tiras', 'you throw'], ['tira', 's/he throws'],
        ['tiramos', 'we throw'], ['tiran', 'they throw'],
    ], [
        ['tiré', 'I threw'], ['tiraste', 'you threw'], ['tiró', 's/he threw'],
        ['tiramos', 'we threw'], ['tiraron', 'they threw'],
    ], [
        ['tiraba', 'I used to throw'], ['tirabas', 'you used to throw'], ['tiraba', 's/he used to throw'],
        ['tirábamos', 'we used to throw'], ['tiraban', 'they used to throw'],
    ]),
    simpleVerb('alquilar', 'to rent, to hire', [
        ['alquilar', 'to rent'], ['alquilado', 'rented'], ['alquilando', 'renting'],
    ], [
        ['alquilo', 'I rent'], ['alquilas', 'you rent'], ['alquila', 's/he rents'],
        ['alquilamos', 'we rent'], ['alquilan', 'they rent'],
    ], [
        ['alquilé', 'I rented'], ['alquilaste', 'you rented'], ['alquiló', 's/he rented'],
        ['alquilamos', 'we rented'], ['alquilaron', 'they rented'],
    ], [
        ['alquilaba', 'I used to rent'], ['alquilabas', 'you used to rent'], ['alquilaba', 's/he used to rent'],
        ['alquilábamos', 'we used to rent'], ['alquilaban', 'they used to rent'],
    ]),
    simpleVerb('diseñar', 'to design', [
        ['diseñar', 'to design'], ['diseñado', 'designed'], ['diseñando', 'designing'],
    ], [
        ['diseño', 'I design'], ['diseñas', 'you design'], ['diseña', 's/he designs'],
        ['diseñamos', 'we design'], ['diseñan', 'they design'],
    ], [
        ['diseñé', 'I designed'], ['diseñaste', 'you designed'], ['diseñó', 's/he designed'],
        ['diseñamos', 'we designed'], ['diseñaron', 'they designed'],
    ], [
        ['diseñaba', 'I used to design'], ['diseñabas', 'you used to design'], ['diseñaba', 's/he used to design'],
        ['diseñábamos', 'we used to design'], ['diseñaban', 'they used to design'],
    ]),
    simpleVerb('recoger', 'to collect, to pick up, to gather', [
        ['recoger', 'to collect'], ['recogido', 'collected'], ['recogiendo', 'collecting'],
    ], [
        ['recojo', 'I collect'], ['recoges', 'you collect'], ['recoge', 's/he collects'],
        ['recogemos', 'we collect'], ['recogen', 'they collect'],
    ], [
        ['recogí', 'I collected'], ['recogiste', 'you collected'], ['recogió', 's/he collected'],
        ['recogimos', 'we collected'], ['recogieron', 'they collected'],
    ], [
        ['recogía', 'I used to collect'], ['recogías', 'you used to collect'], ['recogía', 's/he used to collect'],
        ['recogíamos', 'we used to collect'], ['recogían', 'they used to collect'],
    ]),
    simpleVerb('molestar', 'to bother, to disturb, to annoy', [
        ['molestar', 'to bother'], ['molestado', 'bothered'], ['molestando', 'bothering'],
    ], [
        ['molesto', 'I bother'], ['molestas', 'you bother'], ['molesta', 's/he bothers'],
        ['molestamos', 'we bother'], ['molestan', 'they bother'],
    ], [
        ['molesté', 'I bothered'], ['molestaste', 'you bothered'], ['molestó', 's/he bothered'],
        ['molestamos', 'we bothered'], ['molestaron', 'they bothered'],
    ], [
        ['molestaba', 'I used to bother'], ['molestabas', 'you used to bother'], ['molestaba', 's/he used to bother'],
        ['molestábamos', 'we used to bother'], ['molestaban', 'they used to bother'],
    ]),
    simpleVerb('mover', 'to move (something)', [
        ['mover', 'to move'], ['movido', 'moved'], ['moviendo', 'moving'],
    ], [
        ['muevo', 'I move'], ['mueves', 'you move'], ['mueve', 's/he moves'],
        ['movemos', 'we move'], ['mueven', 'they move'],
    ], [
        ['moví', 'I moved'], ['moviste', 'you moved'], ['movió', 's/he moved'],
        ['movimos', 'we moved'], ['movieron', 'they moved'],
    ], [
        ['movía', 'I used to move'], ['movías', 'you used to move'], ['movía', 's/he used to move'],
        ['movíamos', 'we used to move'], ['movían', 'they used to move'],
    ]),
    simpleVerb('insistir', 'to insist', [
        ['insistir', 'to insist'], ['insistido', 'insisted'], ['insistiendo', 'insisting'],
    ], [
        ['insisto', 'I insist'], ['insistes', 'you insist'], ['insiste', 's/he insists'],
        ['insistimos', 'we insist'], ['insisten', 'they insist'],
    ], [
        ['insistí', 'I insisted'], ['insististe', 'you insisted'], ['insistió', 's/he insisted'],
        ['insistimos', 'we insisted'], ['insistieron', 'they insisted'],
    ], [
        ['insistía', 'I used to insist'], ['insistías', 'you used to insist'], ['insistía', 's/he used to insist'],
        ['insistíamos', 'we used to insist'], ['insistían', 'they used to insist'],
    ]),
    simpleVerb('lamentar', 'to regret, to lament', [
        ['lamentar', 'to regret'], ['lamentado', 'regretted'], ['lamentando', 'regretting'],
    ], [
        ['lamento', 'I regret'], ['lamentas', 'you regret'], ['lamenta', 's/he regrets'],
        ['lamentamos', 'we regret'], ['lamentan', 'they regret'],
    ], [
        ['lamenté', 'I regretted'], ['lamentaste', 'you regretted'], ['lamentó', 's/he regretted'],
        ['lamentamos', 'we regretted'], ['lamentaron', 'they regretted'],
    ], [
        ['lamentaba', 'I used to regret'], ['lamentabas', 'you used to regret'], ['lamentaba', 's/he used to regret'],
        ['lamentábamos', 'we used to regret'], ['lamentaban', 'they used to regret'],
    ]),
    simpleVerb('perdonar', 'to forgive, to pardon, to excuse', [
        ['perdonar', 'to forgive'], ['perdonado', 'forgiven'], ['perdonando', 'forgiving'],
    ], [
        ['perdono', 'I forgive'], ['perdonas', 'you forgive'], ['perdona', 's/he forgives'],
        ['perdonamos', 'we forgive'], ['perdonan', 'they forgive'],
    ], [
        ['perdoné', 'I forgave'], ['perdonaste', 'you forgave'], ['perdonó', 's/he forgave'],
        ['perdonamos', 'we forgave'], ['perdonaron', 'they forgave'],
    ], [
        ['perdonaba', 'I used to forgive'], ['perdonabas', 'you used to forgive'], ['perdonaba', 's/he used to forgive'],
        ['perdonábamos', 'we used to forgive'], ['perdonaban', 'they used to forgive'],
    ]),
    simpleVerb('quejarse', 'to complain, to moan', [
        ['quejarse', 'to complain'], ['quejado', 'complained'], ['quejando', 'complaining'],
    ], [
        ['me quejo', 'I complain'], ['te quejas', 'you complain'], ['se queja', 's/he complains'],
        ['nos quejamos', 'we complain'], ['se quejan', 'they complain'],
    ], [
        ['me quejé', 'I complained'], ['te quejaste', 'you complained'], ['se quejó', 's/he complained'],
        ['nos quejamos', 'we complained'], ['se quejaron', 'they complained'],
    ], [
        ['me quejaba', 'I used to complain'], ['te quejabas', 'you used to complain'], ['se quejaba', 's/he used to complain'],
        ['nos quejábamos', 'we used to complain'], ['se quejaban', 'they used to complain'],
    ]),
    simpleVerb('imprimir', 'to print', [
        ['imprimir', 'to print'], ['impreso', 'printed'], ['imprimiendo', 'printing'],
    ], [
        ['imprimo', 'I print'], ['imprimes', 'you print'], ['imprime', 's/he prints'],
        ['imprimimos', 'we print'], ['imprimen', 'they print'],
    ], [
        ['imprimí', 'I printed'], ['imprimiste', 'you printed'], ['imprimió', 's/he printed'],
        ['imprimimos', 'we printed'], ['imprimieron', 'they printed'],
    ], [
        ['imprimía', 'I used to print'], ['imprimías', 'you used to print'], ['imprimía', 's/he used to print'],
        ['imprimíamos', 'we used to print'], ['imprimían', 'they used to print'],
    ]),
    simpleVerb('faltar', 'to lack, to be missing, to be lacking, to fall short (of)', [
        ['faltar', 'to lack'], ['faltado', 'lacked'], ['faltando', 'lacking'],
    ], [
        ['falto', 'I am missing'], ['faltas', 'you are missing'], ['falta', 's/he is missing'],
        ['faltamos', 'we are missing'], ['faltan', 'they are missing'],
    ], [
        ['falté', 'I was missing'], ['faltaste', 'you were missing'], ['faltó', 's/he was missing'],
        ['faltamos', 'we were missing'], ['faltaron', 'they were missing'],
    ], [
        ['faltaba', 'I used to be missing'], ['faltabas', 'you used to be missing'], ['faltaba', 's/he used to be missing'],
        ['faltábamos', 'we used to be missing'], ['faltaban', 'they used to be missing'],
    ]),
    simpleVerb('saltar', 'to jump, to leap', [
        ['saltar', 'to jump'], ['saltado', 'jumped'], ['saltando', 'jumping'],
    ], [
        ['salto', 'I jump'], ['saltas', 'you jump'], ['salta', 's/he jumps'],
        ['saltamos', 'we jump'], ['saltan', 'they jump'],
    ], [
        ['salté', 'I jumped'], ['saltaste', 'you jumped'], ['saltó', 's/he jumped'],
        ['saltamos', 'we jumped'], ['saltaron', 'they jumped'],
    ], [
        ['saltaba', 'I used to jump'], ['saltabas', 'you used to jump'], ['saltaba', 's/he used to jump'],
        ['saltábamos', 'we used to jump'], ['saltaban', 'they used to jump'],
    ]),
    simpleVerb('escuchar', 'to listen to', [
        ['escuchar', 'to listen to'], ['escuchado', 'listened to'], ['escuchando', 'listening to'],
    ], [
        ['escucho', 'I listen to'], ['escuchas', 'you listen to'], ['escucha', 's/he listens to'],
        ['escuchamos', 'we listen to'], ['escuchan', 'they listen to'],
    ], [
        ['escuché', 'I listened to'], ['escuchaste', 'you listened to'], ['escuchó', 's/he listened to'],
        ['escuchamos', 'we listened to'], ['escucharon', 'they listened to'],
    ], [
        ['escuchaba', 'I used to listen to'], ['escuchabas', 'you used to listen to'], ['escuchaba', 's/he used to listen to'],
        ['escuchábamos', 'we used to listen to'], ['escuchaban', 'they used to listen to'],
    ]),
    simpleVerb('cansar', 'to tire', [
        ['cansar', 'to tire'], ['cansado', 'tired'], ['cansando', 'tiring'],
    ], [
        ['canso', 'I tire'], ['cansas', 'you tire'], ['cansa', 's/he tires'],
        ['cansamos', 'we tire'], ['cansan', 'they tire'],
    ], [
        ['cansé', 'I tired'], ['cansaste', 'you tired'], ['cansó', 's/he tired'],
        ['cansamos', 'we tired'], ['cansaron', 'they tired'],
    ], [
        ['cansaba', 'I used to tire'], ['cansabas', 'you used to tire'], ['cansaba', 's/he used to tire'],
        ['cansábamos', 'we used to tire'], ['cansaban', 'they used to tire'],
    ]),
    simpleVerb('irse', 'to leave, to go away', [
        ['irse', 'to leave'], ['ido', 'left'], ['yendo', 'leaving'],
    ], [
        ['me voy', 'I leave'], ['te vas', 'you leave'], ['se va', 's/he leaves'],
        ['nos vamos', 'we leave'], ['se van', 'they leave'],
    ], [
        ['me fui', 'I left'], ['te fuiste', 'you left'], ['se fue', 's/he left'],
        ['nos fuimos', 'we left'], ['se fueron', 'they left'],
    ], [
        ['me iba', 'I used to leave'], ['te ibas', 'you used to leave'], ['se iba', 's/he used to leave'],
        ['nos íbamos', 'we used to leave'], ['se iban', 'they used to leave'],
    ]),
    simpleVerb('regalar', 'to give away, to present, to give a present', [
        ['regalar', 'to give as a present'], ['regalado', 'given as a present'], ['regalando', 'giving as a present'],
    ], [
        ['regalo', 'I give as a present'], ['regalas', 'you give as a present'], ['regala', 's/he gives as a present'],
        ['regalamos', 'we give as a present'], ['regalan', 'they give as a present'],
    ], [
        ['regalé', 'I gave as a present'], ['regalaste', 'you gave as a present'], ['regaló', 's/he gave as a present'],
        ['regalamos', 'we gave as a present'], ['regalaron', 'they gave as a present'],
    ], [
        ['regalaba', 'I used to give as a present'], ['regalabas', 'you used to give as a present'], ['regalaba', 's/he used to give as a present'],
        ['regalábamos', 'we used to give as a present'], ['regalaban', 'they used to give as a present'],
    ]),
    simpleVerb('encontrar', 'to find', [
        ['encontrar', 'to find'], ['encontrado', 'found'], ['encontrando', 'finding'],
    ], [
        ['encuentro', 'I find'], ['encuentras', 'you find'], ['encuentra', 's/he finds'],
        ['encontramos', 'we find'], ['encuentran', 'they find'],
    ], [
        ['encontré', 'I found'], ['encontraste', 'you found'], ['encontró', 's/he found'],
        ['encontramos', 'we found'], ['encontraron', 'they found'],
    ], [
        ['encontraba', 'I used to find'], ['encontrabas', 'you used to find'], ['encontraba', 's/he used to find'],
        ['encontrábamos', 'we used to find'], ['encontraban', 'they used to find'],
    ]),
    simpleVerb('poner', 'to put, to place', [
        ['poner', 'to put'], ['puesto', 'put'], ['poniendo', 'putting'],
    ], [
        ['pongo', 'I put'], ['pones', 'you put'], ['pone', 's/he puts'],
        ['ponemos', 'we put'], ['ponen', 'they put'],
    ], [
        ['puse', 'I put'], ['pusiste', 'you put'], ['puso', 's/he put'],
        ['pusimos', 'we put'], ['pusieron', 'they put'],
    ], [
        ['ponía', 'I used to put'], ['ponías', 'you used to put'], ['ponía', 's/he used to put'],
        ['poníamos', 'we used to put'], ['ponían', 'they used to put'],
    ]),
    simpleVerb('sentir', 'to feel, to sense, to be sorry', [
        ['sentir', 'to feel'], ['sentido', 'felt'], ['sintiendo', 'feeling'],
    ], [
        ['siento', 'I feel'], ['sientes', 'you feel'], ['siente', 's/he feels'],
        ['sentimos', 'we feel'], ['sienten', 'they feel'],
    ], [
        ['sentí', 'I felt'], ['sentiste', 'you felt'], ['sintió', 's/he felt'],
        ['sentimos', 'we felt'], ['sintieron', 'they felt'],
    ], [
        ['sentía', 'I used to feel'], ['sentías', 'you used to feel'], ['sentía', 's/he used to feel'],
        ['sentíamos', 'we used to feel'], ['sentían', 'they used to feel'],
    ]),
    simpleVerb('dormir', 'to sleep', [
        ['dormir', 'to sleep'], ['dormido', 'slept'], ['durmiendo', 'sleeping'],
    ], [
        ['duermo', 'I sleep'], ['duermes', 'you sleep'], ['duerme', 's/he sleeps'],
        ['dormimos', 'we sleep'], ['duermen', 'they sleep'],
    ], [
        ['dormí', 'I slept'], ['dormiste', 'you slept'], ['durmió', 's/he slept'],
        ['dormimos', 'we slept'], ['durmieron', 'they slept'],
    ], [
        ['dormía', 'I used to sleep'], ['dormías', 'you used to sleep'], ['dormía', 's/he used to sleep'],
        ['dormíamos', 'we used to sleep'], ['dormían', 'they used to sleep'],
    ]),
    simpleVerb('subir', 'to go up, to climb, to raise, to take up', [
        ['subir', 'to go up'], ['subido', 'gone up'], ['subiendo', 'going up'],
    ], [
        ['subo', 'I go up'], ['subes', 'you go up'], ['sube', 's/he goes up'],
        ['subimos', 'we go up'], ['suben', 'they go up'],
    ], [
        ['subí', 'I went up'], ['subiste', 'you went up'], ['subió', 's/he went up'],
        ['subimos', 'we went up'], ['subieron', 'they went up'],
    ], [
        ['subía', 'I used to go up'], ['subías', 'you used to go up'], ['subía', 's/he used to go up'],
        ['subíamos', 'we used to go up'], ['subían', 'they used to go up'],
    ]),
    simpleVerb('bajar', 'to go down, to lower, to take down', [
        ['bajar', 'to go down'], ['bajado', 'gone down'], ['bajando', 'going down'],
    ], [
        ['bajo', 'I go down'], ['bajas', 'you go down'], ['baja', 's/he goes down'],
        ['bajamos', 'we go down'], ['bajan', 'they go down'],
    ], [
        ['bajé', 'I went down'], ['bajaste', 'you went down'], ['bajó', 's/he went down'],
        ['bajamos', 'we went down'], ['bajaron', 'they went down'],
    ], [
        ['bajaba', 'I used to go down'], ['bajabas', 'you used to go down'], ['bajaba', 's/he used to go down'],
        ['bajábamos', 'we used to go down'], ['bajaban', 'they used to go down'],
    ]),
    simpleVerb('olvidar', 'to forget', [
        ['olvidar', 'to forget'], ['olvidado', 'forgotten'], ['olvidando', 'forgetting'],
    ], [
        ['olvido', 'I forget'], ['olvidas', 'you forget'], ['olvida', 's/he forgets'],
        ['olvidamos', 'we forget'], ['olvidan', 'they forget'],
    ], [
        ['olvidé', 'I forgot'], ['olvidaste', 'you forgot'], ['olvidó', 's/he forgot'],
        ['olvidamos', 'we forgot'], ['olvidaron', 'they forgot'],
    ], [
        ['olvidaba', 'I used to forget'], ['olvidabas', 'you used to forget'], ['olvidaba', 's/he used to forget'],
        ['olvidábamos', 'we used to forget'], ['olvidaban', 'they used to forget'],
    ]),
    simpleVerb('levantar', 'to lift, to raise', [
        ['levantar', 'to lift'], ['levantado', 'lifted'], ['levantando', 'lifting'],
    ], [
        ['levanto', 'I lift'], ['levantas', 'you lift'], ['levanta', 's/he lifts'],
        ['levantamos', 'we lift'], ['levantan', 'they lift'],
    ], [
        ['levanté', 'I lifted'], ['levantaste', 'you lifted'], ['levantó', 's/he lifted'],
        ['levantamos', 'we lifted'], ['levantaron', 'they lifted'],
    ], [
        ['levantaba', 'I used to lift'], ['levantabas', 'you used to lift'], ['levantaba', 's/he used to lift'],
        ['levantábamos', 'we used to lift'], ['levantaban', 'they used to lift'],
    ]),
    simpleVerb('despertar', 'to wake (someone) up', [
        ['despertar', 'to wake'], ['despertado', 'woken'], ['despertando', 'waking'],
    ], [
        ['despierto', 'I wake'], ['despiertas', 'you wake'], ['despierta', 's/he wakes'],
        ['despertamos', 'we wake'], ['despiertan', 'they wake'],
    ], [
        ['desperté', 'I woke'], ['despertaste', 'you woke'], ['despertó', 's/he woke'],
        ['despertamos', 'we woke'], ['despertaron', 'they woke'],
    ], [
        ['despertaba', 'I used to wake'], ['despertabas', 'you used to wake'], ['despertaba', 's/he used to wake'],
        ['despertábamos', 'we used to wake'], ['despertaban', 'they used to wake'],
    ]),
    simpleVerb('acordar', 'to agree, to decide on', [
        ['acordar', 'to agree'], ['acordado', 'agreed'], ['acordando', 'agreeing'],
    ], [
        ['acuerdo', 'I agree'], ['acuerdas', 'you agree'], ['acuerda', 's/he agrees'],
        ['acordamos', 'we agree'], ['acuerdan', 'they agree'],
    ], [
        ['acordé', 'I agreed'], ['acordaste', 'you agreed'], ['acordó', 's/he agreed'],
        ['acordamos', 'we agreed'], ['acordaron', 'they agreed'],
    ], [
        ['acordaba', 'I used to agree'], ['acordabas', 'you used to agree'], ['acordaba', 's/he used to agree'],
        ['acordábamos', 'we used to agree'], ['acordaban', 'they used to agree'],
    ]),
    simpleVerb('preocupar', 'to worry (someone), to concern', [
        ['preocupar', 'to worry'], ['preocupado', 'worried'], ['preocupando', 'worrying'],
    ], [
        ['preocupo', 'I worry'], ['preocupas', 'you worry'], ['preocupa', 's/he worries'],
        ['preocupamos', 'we worry'], ['preocupan', 'they worry'],
    ], [
        ['preocupé', 'I worried'], ['preocupaste', 'you worried'], ['preocupó', 's/he worried'],
        ['preocupamos', 'we worried'], ['preocuparon', 'they worried'],
    ], [
        ['preocupaba', 'I used to worry'], ['preocupabas', 'you used to worry'], ['preocupaba', 's/he used to worry'],
        ['preocupábamos', 'we used to worry'], ['preocupaban', 'they used to worry'],
    ]),
    simpleVerb('aburrir', 'to bore', [
        ['aburrir', 'to bore'], ['aburrido', 'bored'], ['aburriendo', 'boring'],
    ], [
        ['aburro', 'I bore'], ['aburres', 'you bore'], ['aburre', 's/he bores'],
        ['aburrimos', 'we bore'], ['aburren', 'they bore'],
    ], [
        ['aburrí', 'I bored'], ['aburriste', 'you bored'], ['aburrió', 's/he bored'],
        ['aburrimos', 'we bored'], ['aburrieron', 'they bored'],
    ], [
        ['aburría', 'I used to bore'], ['aburrías', 'you used to bore'], ['aburría', 's/he used to bore'],
        ['aburríamos', 'we used to bore'], ['aburrían', 'they used to bore'],
    ]),
    simpleVerb('lavar', 'to wash', [
        ['lavar', 'to wash'], ['lavado', 'washed'], ['lavando', 'washing'],
    ], [
        ['lavo', 'I wash'], ['lavas', 'you wash'], ['lava', 's/he washes'],
        ['lavamos', 'we wash'], ['lavan', 'they wash'],
    ], [
        ['lavé', 'I washed'], ['lavaste', 'you washed'], ['lavó', 's/he washed'],
        ['lavamos', 'we washed'], ['lavaron', 'they washed'],
    ], [
        ['lavaba', 'I used to wash'], ['lavabas', 'you used to wash'], ['lavaba', 's/he used to wash'],
        ['lavábamos', 'we used to wash'], ['lavaban', 'they used to wash'],
    ]),
    simpleVerb('pesar', 'to weigh', [
        ['pesar', 'to weigh'], ['pesado', 'weighed'], ['pesando', 'weighing'],
    ], [
        ['peso', 'I weigh'], ['pesas', 'you weigh'], ['pesa', 's/he weighs'],
        ['pesamos', 'we weigh'], ['pesan', 'they weigh'],
    ], [
        ['pesé', 'I weighed'], ['pesaste', 'you weighed'], ['pesó', 's/he weighed'],
        ['pesamos', 'we weighed'], ['pesaron', 'they weighed'],
    ], [
        ['pesaba', 'I used to weigh'], ['pesabas', 'you used to weigh'], ['pesaba', 's/he used to weigh'],
        ['pesábamos', 'we used to weigh'], ['pesaban', 'they used to weigh'],
    ]),
    simpleVerb('agarrar', 'to grab, to catch', [
        ['agarrar', 'to grab'], ['agarrado', 'grabbed'], ['agarrando', 'grabbing'],
    ], [
        ['agarro', 'I grab'], ['agarras', 'you grab'], ['agarra', 's/he grabs'],
        ['agarramos', 'we grab'], ['agarran', 'they grab'],
    ], [
        ['agarré', 'I grabbed'], ['agarraste', 'you grabbed'], ['agarró', 's/he grabbed'],
        ['agarramos', 'we grabbed'], ['agarraron', 'they grabbed'],
    ], [
        ['agarraba', 'I used to grab'], ['agarrabas', 'you used to grab'], ['agarraba', 's/he used to grab'],
        ['agarrábamos', 'we used to grab'], ['agarraban', 'they used to grab'],
    ]),
    simpleVerb('sorprender', 'to surprise', [
        ['sorprender', 'to surprise'], ['sorprendido', 'surprised'], ['sorprendiendo', 'surprising'],
    ], [
        ['sorprendo', 'I surprise'], ['sorprendes', 'you surprise'], ['sorprende', 's/he surprises'],
        ['sorprendemos', 'we surprise'], ['sorprenden', 'they surprise'],
    ], [
        ['sorprendí', 'I surprised'], ['sorprendiste', 'you surprised'], ['sorprendió', 's/he surprised'],
        ['sorprendimos', 'we surprised'], ['sorprendieron', 'they surprised'],
    ], [
        ['sorprendía', 'I used to surprise'], ['sorprendías', 'you used to surprise'], ['sorprendía', 's/he used to surprise'],
        ['sorprendíamos', 'we used to surprise'], ['sorprendían', 'they used to surprise'],
    ]),
    simpleVerb('amanecer', 'to dawn, to get light, to wake up', [
        ['amanecer', 'to dawn'], ['amanecido', 'dawned'], ['amaneciendo', 'dawning'],
    ], [
        ['amanezco', 'I wake up'], ['amaneces', 'you wake up'], ['amanece', 'it dawns, s/he wakes up'],
        ['amanecemos', 'we wake up'], ['amanecen', 'they wake up'],
    ], [
        ['amanecí', 'I woke up'], ['amaneciste', 'you woke up'], ['amaneció', 'it dawned, s/he woke up'],
        ['amanecimos', 'we woke up'], ['amanecieron', 'they woke up'],
    ], [
        ['amanecía', 'I used to wake up'], ['amanecías', 'you used to wake up'], ['amanecía', 'it used to dawn, s/he used to wake up'],
        ['amanecíamos', 'we used to wake up'], ['amanecían', 'they used to wake up'],
    ]),
    simpleVerb('anochecer', 'to get dark, to become night', [
        ['anochecer', 'to get dark'], ['anochecido', 'gotten dark'], ['anocheciendo', 'getting dark'],
    ], [
        ['anochezco', 'I end the day'], ['anocheces', 'you end the day'], ['anochece', 'it gets dark, s/he ends the day'],
        ['anochecemos', 'we end the day'], ['anochecen', 'they end the day'],
    ], [
        ['anochecí', 'I ended the day'], ['anocheciste', 'you ended the day'], ['anocheció', 'it got dark, s/he ended the day'],
        ['anochecimos', 'we ended the day'], ['anochecieron', 'they ended the day'],
    ], [
        ['anochecía', 'I used to end the day'], ['anochecías', 'you used to end the day'], ['anochecía', 'it used to get dark, s/he used to end the day'],
        ['anochecíamos', 'we used to end the day'], ['anochecían', 'they used to end the day'],
    ]),
    simpleVerb('exigir', 'to require, to demand', [
        ['exigir', 'to demand'], ['exigido', 'demanded'], ['exigiendo', 'demanding'],
    ], [
        ['exijo', 'I demand'], ['exiges', 'you demand'], ['exige', 's/he demands'],
        ['exigimos', 'we demand'], ['exigen', 'they demand'],
    ], [
        ['exigí', 'I demanded'], ['exigiste', 'you demanded'], ['exigió', 's/he demanded'],
        ['exigimos', 'we demanded'], ['exigieron', 'they demanded'],
    ], [
        ['exigía', 'I used to demand'], ['exigías', 'you used to demand'], ['exigía', 's/he used to demand'],
        ['exigíamos', 'we used to demand'], ['exigían', 'they used to demand'],
    ]),
    simpleVerb('criticar', 'to criticize', [
        ['criticar', 'to criticize'], ['criticado', 'criticized'], ['criticando', 'criticizing'],
    ], [
        ['critico', 'I criticize'], ['criticas', 'you criticize'], ['critica', 's/he criticizes'],
        ['criticamos', 'we criticize'], ['critican', 'they criticize'],
    ], [
        ['critiqué', 'I criticized'], ['criticaste', 'you criticized'], ['criticó', 's/he criticized'],
        ['criticamos', 'we criticized'], ['criticaron', 'they criticized'],
    ], [
        ['criticaba', 'I used to criticize'], ['criticabas', 'you used to criticize'], ['criticaba', 's/he used to criticize'],
        ['criticábamos', 'we used to criticize'], ['criticaban', 'they used to criticize'],
    ]),
    simpleVerb('apoyar', 'to support', [
        ['apoyar', 'to support'], ['apoyado', 'supported'], ['apoyando', 'supporting'],
    ], [
        ['apoyo', 'I support'], ['apoyas', 'you support'], ['apoya', 's/he supports'],
        ['apoyamos', 'we support'], ['apoyan', 'they support'],
    ], [
        ['apoyé', 'I supported'], ['apoyaste', 'you supported'], ['apoyó', 's/he supported'],
        ['apoyamos', 'we supported'], ['apoyaron', 'they supported'],
    ], [
        ['apoyaba', 'I used to support'], ['apoyabas', 'you used to support'], ['apoyaba', 's/he used to support'],
        ['apoyábamos', 'we used to support'], ['apoyaban', 'they used to support'],
    ]),
    simpleVerb('ofrecer', 'to offer, to provide (a service)', [
        ['ofrecer', 'to offer'], ['ofrecido', 'offered'], ['ofreciendo', 'offering'],
    ], [
        ['ofrezco', 'I offer'], ['ofreces', 'you offer'], ['ofrece', 's/he offers'],
        ['ofrecemos', 'we offer'], ['ofrecen', 'they offer'],
    ], [
        ['ofrecí', 'I offered'], ['ofreciste', 'you offered'], ['ofreció', 's/he offered'],
        ['ofrecimos', 'we offered'], ['ofrecieron', 'they offered'],
    ], [
        ['ofrecía', 'I used to offer'], ['ofrecías', 'you used to offer'], ['ofrecía', 's/he used to offer'],
        ['ofrecíamos', 'we used to offer'], ['ofrecían', 'they used to offer'],
    ]),
    simpleVerb('asustar', 'to frighten, to scare', [
        ['asustar', 'to scare'], ['asustado', 'scared'], ['asustando', 'scaring'],
    ], [
        ['asusto', 'I scare'], ['asustas', 'you scare'], ['asusta', 's/he scares'],
        ['asustamos', 'we scare'], ['asustan', 'they scare'],
    ], [
        ['asusté', 'I scared'], ['asustaste', 'you scared'], ['asustó', 's/he scared'],
        ['asustamos', 'we scared'], ['asustaron', 'they scared'],
    ], [
        ['asustaba', 'I used to scare'], ['asustabas', 'you used to scare'], ['asustaba', 's/he used to scare'],
        ['asustábamos', 'we used to scare'], ['asustaban', 'they used to scare'],
    ]),
    simpleVerb('temer', 'to fear, to be afraid of', [
        ['temer', 'to fear'], ['temido', 'feared'], ['temiendo', 'fearing'],
    ], [
        ['temo', 'I fear'], ['temes', 'you fear'], ['teme', 's/he fears'],
        ['tememos', 'we fear'], ['temen', 'they fear'],
    ], [
        ['temí', 'I feared'], ['temiste', 'you feared'], ['temió', 's/he feared'],
        ['temimos', 'we feared'], ['temieron', 'they feared'],
    ], [
        ['temía', 'I used to fear'], ['temías', 'you used to fear'], ['temía', 's/he used to fear'],
        ['temíamos', 'we used to fear'], ['temían', 'they used to fear'],
    ]),
    simpleVerb('pasear', 'to go for a walk, to stroll, to walk (a dog)', [
        ['pasear', 'to go for a walk'], ['paseado', 'walked'], ['paseando', 'walking'],
    ], [
        ['paseo', 'I go for a walk'], ['paseas', 'you go for a walk'], ['pasea', 's/he goes for a walk'],
        ['paseamos', 'we go for a walk'], ['pasean', 'they go for a walk'],
    ], [
        ['paseé', 'I went for a walk'], ['paseaste', 'you went for a walk'], ['paseó', 's/he went for a walk'],
        ['paseamos', 'we went for a walk'], ['pasearon', 'they went for a walk'],
    ], [
        ['paseaba', 'I used to go for walks'], ['paseabas', 'you used to go for walks'], ['paseaba', 's/he used to go for walks'],
        ['paseábamos', 'we used to go for walks'], ['paseaban', 'they used to go for walks'],
    ]),
    simpleVerb('guiar', 'to guide, to lead, to steer', [
        ['guiar', 'to guide'], ['guiado', 'guided'], ['guiando', 'guiding'],
    ], [
        ['guío', 'I guide'], ['guías', 'you guide'], ['guía', 's/he guides'],
        ['guiamos', 'we guide'], ['guían', 'they guide'],
    ], [
        ['guie', 'I guided'], ['guiaste', 'you guided'], ['guio', 's/he guided'],
        ['guiamos', 'we guided'], ['guiaron', 'they guided'],
    ], [
        ['guiaba', 'I used to guide'], ['guiabas', 'you used to guide'], ['guiaba', 's/he used to guide'],
        ['guiábamos', 'we used to guide'], ['guiaban', 'they used to guide'],
    ]),
    simpleVerb('lastimar', 'to hurt, to injure', [
        ['lastimar', 'to hurt'], ['lastimado', 'hurt'], ['lastimando', 'hurting'],
    ], [
        ['lastimo', 'I hurt'], ['lastimas', 'you hurt'], ['lastima', 's/he hurts'],
        ['lastimamos', 'we hurt'], ['lastiman', 'they hurt'],
    ], [
        ['lastimé', 'I hurt'], ['lastimaste', 'you hurt'], ['lastimó', 's/he hurt'],
        ['lastimamos', 'we hurt'], ['lastimaron', 'they hurt'],
    ], [
        ['lastimaba', 'I used to hurt'], ['lastimabas', 'you used to hurt'], ['lastimaba', 's/he used to hurt'],
        ['lastimábamos', 'we used to hurt'], ['lastimaban', 'they used to hurt'],
    ]),
    simpleVerb('lastimarse', 'to hurt yourself, to get hurt', [
        ['lastimarse', 'to hurt yourself'], ['lastimado', 'hurt'], ['lastimando', 'hurting'],
    ], [
        ['me lastimo', 'I hurt myself'], ['te lastimas', 'you hurt yourself'], ['se lastima', 's/he hurts herself/himself'],
        ['nos lastimamos', 'we hurt ourselves'], ['se lastiman', 'they hurt themselves'],
    ], [
        ['me lastimé', 'I hurt myself'], ['te lastimaste', 'you hurt yourself'], ['se lastimó', 's/he hurt herself/himself'],
        ['nos lastimamos', 'we hurt ourselves'], ['se lastimaron', 'they hurt themselves'],
    ], [
        ['me lastimaba', 'I used to hurt myself'], ['te lastimabas', 'you used to hurt yourself'], ['se lastimaba', 's/he used to hurt herself/himself'],
        ['nos lastimábamos', 'we used to hurt ourselves'], ['se lastimaban', 'they used to hurt themselves'],
    ]),
    simpleVerb('respirar', 'to breathe', [
        ['respirar', 'to breathe'], ['respirado', 'breathed'], ['respirando', 'breathing'],
    ], [
        ['respiro', 'I breathe'], ['respiras', 'you breathe'], ['respira', 's/he breathes'],
        ['respiramos', 'we breathe'], ['respiran', 'they breathe'],
    ], [
        ['respiré', 'I breathed'], ['respiraste', 'you breathed'], ['respiró', 's/he breathed'],
        ['respiramos', 'we breathed'], ['respiraron', 'they breathed'],
    ], [
        ['respiraba', 'I used to breathe'], ['respirabas', 'you used to breathe'], ['respiraba', 's/he used to breathe'],
        ['respirábamos', 'we used to breathe'], ['respiraban', 'they used to breathe'],
    ]),
    simpleVerb('chocar', 'to crash, to collide, to annoy', [
        ['chocar', 'to crash'], ['chocado', 'crashed'], ['chocando', 'crashing'],
    ], [
        ['choco', 'I crash'], ['chocas', 'you crash'], ['choca', 's/he crashes'],
        ['chocamos', 'we crash'], ['chocan', 'they crash'],
    ], [
        ['choqué', 'I crashed'], ['chocaste', 'you crashed'], ['chocó', 's/he crashed'],
        ['chocamos', 'we crashed'], ['chocaron', 'they crashed'],
    ], [
        ['chocaba', 'I used to crash'], ['chocabas', 'you used to crash'], ['chocaba', 's/he used to crash'],
        ['chocábamos', 'we used to crash'], ['chocaban', 'they used to crash'],
    ]),
    simpleVerb('romperse', 'to break (a bone), to get broken', [
        ['romperse', 'to break'], ['roto', 'broken'], ['rompiendo', 'breaking'],
    ], [
        ['me rompo', 'I break'], ['te rompes', 'you break'], ['se rompe', 's/he breaks / it breaks'],
        ['nos rompemos', 'we break'], ['se rompen', 'they break'],
    ], [
        ['me rompí', 'I broke'], ['te rompiste', 'you broke'], ['se rompió', 's/he broke / it broke'],
        ['nos rompimos', 'we broke'], ['se rompieron', 'they broke'],
    ], [
        ['me rompía', 'I used to break'], ['te rompías', 'you used to break'], ['se rompía', 's/he used to break / it used to break'],
        ['nos rompíamos', 'we used to break'], ['se rompían', 'they used to break'],
    ]),
    simpleVerb('fracturarse', 'to fracture, to break (a bone)', [
        ['fracturarse', 'to fracture'], ['fracturado', 'fractured'], ['fracturando', 'fracturing'],
    ], [
        ['me fracturo', 'I fracture'], ['te fracturas', 'you fracture'], ['se fractura', 's/he fractures'],
        ['nos fracturamos', 'we fracture'], ['se fracturan', 'they fracture'],
    ], [
        ['me fracturé', 'I fractured'], ['te fracturaste', 'you fractured'], ['se fracturó', 's/he fractured'],
        ['nos fracturamos', 'we fractured'], ['se fracturaron', 'they fractured'],
    ], [
        ['me fracturaba', 'I used to fracture'], ['te fracturabas', 'you used to fracture'], ['se fracturaba', 's/he used to fracture'],
        ['nos fracturábamos', 'we used to fracture'], ['se fracturaban', 'they used to fracture'],
    ]),
    simpleVerb('socorrer', 'to help, to come to someone\'s aid, to rescue', [
        ['socorrer', 'to help'], ['socorrido', 'helped'], ['socorriendo', 'helping'],
    ], [
        ['socorro', 'I help'], ['socorres', 'you help'], ['socorre', 's/he helps'],
        ['socorremos', 'we help'], ['socorren', 'they help'],
    ], [
        ['socorrí', 'I helped'], ['socorriste', 'you helped'], ['socorrió', 's/he helped'],
        ['socorrimos', 'we helped'], ['socorrieron', 'they helped'],
    ], [
        ['socorría', 'I used to help'], ['socorrías', 'you used to help'], ['socorría', 's/he used to help'],
        ['socorríamos', 'we used to help'], ['socorrían', 'they used to help'],
    ]),
    simpleVerb('asustarse', 'to get frightened, to get scared', [
        ['asustarse', 'to get scared'], ['asustado', 'scared'], ['asustando', 'getting scared'],
    ], [
        ['me asusto', 'I get scared'], ['te asustas', 'you get scared'], ['se asusta', 's/he gets scared'],
        ['nos asustamos', 'we get scared'], ['se asustan', 'they get scared'],
    ], [
        ['me asusté', 'I got scared'], ['te asustaste', 'you got scared'], ['se asustó', 's/he got scared'],
        ['nos asustamos', 'we got scared'], ['se asustaron', 'they got scared'],
    ], [
        ['me asustaba', 'I used to get scared'], ['te asustabas', 'you used to get scared'], ['se asustaba', 's/he used to get scared'],
        ['nos asustábamos', 'we used to get scared'], ['se asustaban', 'they used to get scared'],
    ]),    simpleVerb('conducir', 'to drive, to lead, to conduct', [
        ['conducir', 'to drive'], ['conducido', 'driven'], ['conduciendo', 'driving'],
    ], [
        ['conduzco', 'I drive'], ['conduces', 'you drive'], ['conduce', 's/he drives'],
        ['conducimos', 'we drive'], ['conducen', 'they drive'],
    ], [
        ['conduje', 'I drove'], ['condujiste', 'you drove'], ['condujo', 's/he drove'],
        ['condujimos', 'we drove'], ['condujeron', 'they drove'],
    ], [
        ['conducía', 'I used to drive'], ['conducías', 'you used to drive'], ['conducía', 's/he used to drive'],
        ['conducíamos', 'we used to drive'], ['conducían', 'they used to drive'],
    ]),
    simpleVerb('reír', 'to laugh', [
        ['reír', 'to laugh'], ['reído', 'laughed'], ['riendo', 'laughing'],
    ], [
        ['río', 'I laugh'], ['ríes', 'you laugh'], ['ríe', 's/he laughs'],
        ['reímos', 'we laugh'], ['ríen', 'they laugh'],
    ], [
        ['reí', 'I laughed'], ['reíste', 'you laughed'], ['rio', 's/he laughed'],
        ['reímos', 'we laughed'], ['rieron', 'they laughed'],
    ], [
        ['reía', 'I used to laugh'], ['reías', 'you used to laugh'], ['reía', 's/he used to laugh'],
        ['reíamos', 'we used to laugh'], ['reían', 'they used to laugh'],
    ]),
    simpleVerb('mojar', 'to wet, to get (something) wet, to dip', [
        ['mojar', 'to wet'], ['mojado', 'wet'], ['mojando', 'wetting'],
    ], [
        ['mojo', 'I wet'], ['mojas', 'you wet'], ['moja', 's/he wets'],
        ['mojamos', 'we wet'], ['mojan', 'they wet'],
    ], [
        ['mojé', 'I wet'], ['mojaste', 'you wet'], ['mojó', 's/he wet'],
        ['mojamos', 'we wet'], ['mojaron', 'they wet'],
    ], [
        ['mojaba', 'I used to wet'], ['mojabas', 'you used to wet'], ['mojaba', 's/he used to wet'],
        ['mojábamos', 'we used to wet'], ['mojaban', 'they used to wet'],
    ]),
    simpleVerb('mojarse', 'to get wet', [
        ['mojarse', 'to get wet'], ['mojado', 'wet'], ['mojando', 'getting wet'],
    ], [
        ['me mojo', 'I get wet'], ['te mojas', 'you get wet'], ['se moja', 's/he gets wet / it gets wet'],
        ['nos mojamos', 'we get wet'], ['se mojan', 'they get wet'],
    ], [
        ['me mojé', 'I got wet'], ['te mojaste', 'you got wet'], ['se mojó', 's/he got wet / it got wet'],
        ['nos mojamos', 'we got wet'], ['se mojaron', 'they got wet'],
    ], [
        ['me mojaba', 'I used to get wet'], ['te mojabas', 'you used to get wet'], ['se mojaba', 's/he used to get wet / it used to get wet'],
        ['nos mojábamos', 'we used to get wet'], ['se mojaban', 'they used to get wet'],
    ]),
    simpleVerb('herir', 'to wound, to injure, to hurt (feelings)', [
        ['herir', 'to wound'], ['herido', 'wounded'], ['hiriendo', 'wounding'],
    ], [
        ['hiero', 'I wound'], ['hieres', 'you wound'], ['hiere', 's/he wounds'],
        ['herimos', 'we wound'], ['hieren', 'they wound'],
    ], [
        ['herí', 'I wounded'], ['heriste', 'you wounded'], ['hirió', 's/he wounded'],
        ['herimos', 'we wounded'], ['hirieron', 'they wounded'],
    ], [
        ['hería', 'I used to wound'], ['herías', 'you used to wound'], ['hería', 's/he used to wound'],
        ['heríamos', 'we used to wound'], ['herían', 'they used to wound'],
    ]),
    simpleVerb('herirse', 'to get hurt, to injure oneself', [
        ['herirse', 'to get hurt'], ['herido', 'hurt'], ['hiriendo', 'getting hurt'],
    ], [
        ['me hiero', 'I get hurt'], ['te hieres', 'you get hurt'], ['se hiere', 's/he gets hurt'],
        ['nos herimos', 'we get hurt'], ['se hieren', 'they get hurt'],
    ], [
        ['me herí', 'I got hurt'], ['te heriste', 'you got hurt'], ['se hirió', 's/he got hurt'],
        ['nos herimos', 'we got hurt'], ['se hirieron', 'they got hurt'],
    ], [
        ['me hería', 'I used to get hurt'], ['te herías', 'you used to get hurt'], ['se hería', 's/he used to get hurt'],
        ['nos heríamos', 'we used to get hurt'], ['se herían', 'they used to get hurt'],
    ]),
    simpleVerb('caerse', 'to fall, to fall down', [
        ['caerse', 'to fall down'], ['caído', 'fallen'], ['cayendo', 'falling'],
    ], [
        ['me caigo', 'I fall down'], ['te caes', 'you fall down'], ['se cae', 's/he falls down'],
        ['nos caemos', 'we fall down'], ['se caen', 'they fall down'],
    ], [
        ['me caí', 'I fell down'], ['te caíste', 'you fell down'], ['se cayó', 's/he fell down'],
        ['nos caímos', 'we fell down'], ['se cayeron', 'they fell down'],
    ], [
        ['me caía', 'I used to fall down'], ['te caías', 'you used to fall down'], ['se caía', 's/he used to fall down'],
        ['nos caíamos', 'we used to fall down'], ['se caían', 'they used to fall down'],
    ]),
    simpleVerb('revisar', 'to check, to review, to inspect', [
        ['revisar', 'to check'], ['revisado', 'checked'], ['revisando', 'checking'],
    ], [
        ['reviso', 'I check'], ['revisas', 'you check'], ['revisa', 's/he checks'],
        ['revisamos', 'we check'], ['revisan', 'they check'],
    ], [
        ['revisé', 'I checked'], ['revisaste', 'you checked'], ['revisó', 's/he checked'],
        ['revisamos', 'we checked'], ['revisaron', 'they checked'],
    ], [
        ['revisaba', 'I used to check'], ['revisabas', 'you used to check'], ['revisaba', 's/he used to check'],
        ['revisábamos', 'we used to check'], ['revisaban', 'they used to check'],
    ]),
    simpleVerb('desaparecer', 'to disappear, to vanish', [
        ['desaparecer', 'to disappear'], ['desaparecido', 'disappeared'], ['desapareciendo', 'disappearing'],
    ], [
        ['desaparezco', 'I disappear'], ['desapareces', 'you disappear'], ['desaparece', 's/he disappears'],
        ['desaparecemos', 'we disappear'], ['desaparecen', 'they disappear'],
    ], [
        ['desaparecí', 'I disappeared'], ['desapareciste', 'you disappeared'], ['desapareció', 's/he disappeared'],
        ['desaparecimos', 'we disappeared'], ['desaparecieron', 'they disappeared'],
    ], [
        ['desaparecía', 'I used to disappear'], ['desaparecías', 'you used to disappear'], ['desaparecía', 's/he used to disappear'],
        ['desaparecíamos', 'we used to disappear'], ['desaparecían', 'they used to disappear'],
    ]),
    simpleVerb('aliviar', 'to alleviate, to relieve', [
        ['aliviar', 'to relieve'], ['aliviado', 'relieved'], ['aliviando', 'relieving'],
    ], [
        ['alivio', 'I relieve'], ['alivias', 'you relieve'], ['alivia', 's/he relieves'],
        ['aliviamos', 'we relieve'], ['alivian', 'they relieve'],
    ], [
        ['alivié', 'I relieved'], ['aliviaste', 'you relieved'], ['alivió', 's/he relieved'],
        ['aliviamos', 'we relieved'], ['aliviaron', 'they relieved'],
    ], [
        ['aliviaba', 'I used to relieve'], ['aliviabas', 'you used to relieve'], ['aliviaba', 's/he used to relieve'],
        ['aliviábamos', 'we used to relieve'], ['aliviaban', 'they used to relieve'],
    ]),
    simpleVerb('aconsejar', 'to advise, to suggest, to counsel', [
        ['aconsejar', 'to advise'], ['aconsejado', 'advised'], ['aconsejando', 'advising'],
    ], [
        ['aconsejo', 'I advise'], ['aconsejas', 'you advise'], ['aconseja', 's/he advises'],
        ['aconsejamos', 'we advise'], ['aconsejan', 'they advise'],
    ], [
        ['aconsejé', 'I advised'], ['aconsejaste', 'you advised'], ['aconsejó', 's/he advised'],
        ['aconsejamos', 'we advised'], ['aconsejaron', 'they advised'],
    ], [
        ['aconsejaba', 'I used to advise'], ['aconsejabas', 'you used to advise'], ['aconsejaba', 's/he used to advise'],
        ['aconsejábamos', 'we used to advise'], ['aconsejaban', 'they used to advise'],
    ]),
    simpleVerb('contactar', 'to contact', [
        ['contactar', 'to contact'], ['contactado', 'contacted'], ['contactando', 'contacting'],
    ], [
        ['contacto', 'I contact'], ['contactas', 'you contact'], ['contacta', 's/he contacts'],
        ['contactamos', 'we contact'], ['contactan', 'they contact'],
    ], [
        ['contacté', 'I contacted'], ['contactaste', 'you contacted'], ['contactó', 's/he contacted'],
        ['contactamos', 'we contacted'], ['contactaron', 'they contacted'],
    ], [
        ['contactaba', 'I used to contact'], ['contactabas', 'you used to contact'], ['contactaba', 's/he used to contact'],
        ['contactábamos', 'we used to contact'], ['contactaban', 'they used to contact'],
    ]),
    simpleVerb('guardar', 'to save (information), to keep, to guard, to hold', [
        ['guardar', 'to save'], ['guardado', 'saved'], ['guardando', 'saving'],
    ], [
        ['guardo', 'I save'], ['guardas', 'you save'], ['guarda', 's/he saves'],
        ['guardamos', 'we save'], ['guardan', 'they save'],
    ], [
        ['guardé', 'I saved'], ['guardaste', 'you saved'], ['guardó', 's/he saved'],
        ['guardamos', 'we saved'], ['guardaron', 'they saved'],
    ], [
        ['guardaba', 'I used to save'], ['guardabas', 'you used to save'], ['guardaba', 's/he used to save'],
        ['guardábamos', 'we used to save'], ['guardaban', 'they used to save'],
    ]),
    simpleVerb('barrer', 'to sweep', [
        ['barrer', 'to sweep'], ['barrido', 'swept'], ['barriendo', 'sweeping'],
    ], [
        ['barro', 'I sweep'], ['barres', 'you sweep'], ['barre', 's/he sweeps'],
        ['barremos', 'we sweep'], ['barren', 'they sweep'],
    ], [
        ['barrí', 'I swept'], ['barriste', 'you swept'], ['barrió', 's/he swept'],
        ['barrimos', 'we swept'], ['barrieron', 'they swept'],
    ], [
        ['barría', 'I used to sweep'], ['barrías', 'you used to sweep'], ['barría', 's/he used to sweep'],
        ['barríamos', 'we used to sweep'], ['barrían', 'they used to sweep'],
    ]),
    simpleVerb('vendar', 'to bandage', [
        ['vendar', 'to bandage'], ['vendado', 'bandaged'], ['vendando', 'bandaging'],
    ], [
        ['vendo', 'I bandage'], ['vendas', 'you bandage'], ['venda', 's/he bandages'],
        ['vendamos', 'we bandage'], ['vendan', 'they bandage'],
    ], [
        ['vendé', 'I bandaged'], ['vendaste', 'you bandaged'], ['vendó', 's/he bandaged'],
        ['vendamos', 'we bandaged'], ['vendaron', 'they bandaged'],
    ], [
        ['vendaba', 'I used to bandage'], ['vendabas', 'you used to bandage'], ['vendaba', 's/he used to bandage'],
        ['vendábamos', 'we used to bandage'], ['vendaban', 'they used to bandage'],
    ]),
    simpleVerb('sostener', 'to sustain, to hold', [
        ['sostener', 'to hold'], ['sostenido', 'held'], ['sosteniendo', 'holding'],
    ], [
        ['sostengo', 'I hold'], ['sostienes', 'you hold'], ['sostiene', 's/he holds'],
        ['sostenemos', 'we hold'], ['sostienen', 'they hold'],
    ], [
        ['sostuve', 'I held'], ['sostuviste', 'you held'], ['sostuvo', 's/he held'],
        ['sostuvimos', 'we held'], ['sostuvieron', 'they held'],
    ], [
        ['sostenía', 'I used to hold'], ['sostenías', 'you used to hold'], ['sostenía', 's/he used to hold'],
        ['sosteníamos', 'we used to hold'], ['sostenían', 'they used to hold'],
    ]),
    simpleVerb('golpear', 'to hit, to strike, to beat, to pound', [
        ['golpear', 'to hit'], ['golpeado', 'hit'], ['golpeando', 'hitting'],
    ], [
        ['golpeo', 'I hit'], ['golpeas', 'you hit'], ['golpea', 's/he hits'],
        ['golpeamos', 'we hit'], ['golpean', 'they hit'],
    ], [
        ['golpeé', 'I hit'], ['golpeaste', 'you hit'], ['golpeó', 's/he hit'],
        ['golpeamos', 'we hit'], ['golpearon', 'they hit'],
    ], [
        ['golpeaba', 'I used to hit'], ['golpeabas', 'you used to hit'], ['golpeaba', 's/he used to hit'],
        ['golpeábamos', 'we used to hit'], ['golpeaban', 'they used to hit'],
    ]),
    simpleVerb('doblar', 'to bend, to flex, to double, to fold, to turn', [
        ['doblar', 'to fold'], ['doblado', 'folded'], ['doblando', 'folding'],
    ], [
        ['doblo', 'I fold'], ['doblas', 'you fold'], ['dobla', 's/he folds'],
        ['doblamos', 'we fold'], ['doblan', 'they fold'],
    ], [
        ['doblé', 'I folded'], ['doblaste', 'you folded'], ['dobló', 's/he folded'],
        ['doblamos', 'we folded'], ['doblaron', 'they folded'],
    ], [
        ['doblaba', 'I used to fold'], ['doblabas', 'you used to fold'], ['doblaba', 's/he used to fold'],
        ['doblábamos', 'we used to fold'], ['doblaban', 'they used to fold'],
    ]),
    simpleVerb('desear', 'to wish, to want, to desire', [
        ['desear', 'to wish'], ['deseado', 'wished'], ['deseando', 'wishing'],
    ], [
        ['deseo', 'I wish'], ['deseas', 'you wish'], ['desea', 's/he wishes'],
        ['deseamos', 'we wish'], ['desean', 'they wish'],
    ], [
        ['deseé', 'I wished'], ['deseaste', 'you wished'], ['deseó', 's/he wished'],
        ['deseamos', 'we wished'], ['desearon', 'they wished'],
    ], [
        ['deseaba', 'I used to wish'], ['deseabas', 'you used to wish'], ['deseaba', 's/he used to wish'],
        ['deseábamos', 'we used to wish'], ['deseaban', 'they used to wish'],
    ]),
    simpleVerb('festejar', 'to celebrate', [
        ['festejar', 'to celebrate'], ['festejado', 'celebrated'], ['festejando', 'celebrating'],
    ], [
        ['festejo', 'I celebrate'], ['festejas', 'you celebrate'], ['festeja', 's/he celebrates'],
        ['festejamos', 'we celebrate'], ['festejan', 'they celebrate'],
    ], [
        ['festejé', 'I celebrated'], ['festejaste', 'you celebrated'], ['festejó', 's/he celebrated'],
        ['festejamos', 'we celebrated'], ['festejaron', 'they celebrated'],
    ], [
        ['festejaba', 'I used to celebrate'], ['festejabas', 'you used to celebrate'], ['festejaba', 's/he used to celebrate'],
        ['festejábamos', 'we used to celebrate'], ['festejaban', 'they used to celebrate'],
    ]),
    simpleVerb('experimentar', 'to experiment, to experience', [
        ['experimentar', 'to experience'], ['experimentado', 'experienced'], ['experimentando', 'experiencing'],
    ], [
        ['experimento', 'I experience'], ['experimentas', 'you experience'], ['experimenta', 's/he experiences'],
        ['experimentamos', 'we experience'], ['experimentan', 'they experience'],
    ], [
        ['experimenté', 'I experienced'], ['experimentaste', 'you experienced'], ['experimentó', 's/he experienced'],
        ['experimentamos', 'we experienced'], ['experimentaron', 'they experienced'],
    ], [
        ['experimentaba', 'I used to experience'], ['experimentabas', 'you used to experience'], ['experimentaba', 's/he used to experience'],
        ['experimentábamos', 'we used to experience'], ['experimentaban', 'they used to experience'],
    ]),
    simpleVerb('compartir', 'to share', [
        ['compartir', 'to share'], ['compartido', 'shared'], ['compartiendo', 'sharing'],
    ], [
        ['comparto', 'I share'], ['compartes', 'you share'], ['comparte', 's/he shares'],
        ['compartimos', 'we share'], ['comparten', 'they share'],
    ], [
        ['compartí', 'I shared'], ['compartiste', 'you shared'], ['compartió', 's/he shared'],
        ['compartimos', 'we shared'], ['compartieron', 'they shared'],
    ], [
        ['compartía', 'I used to share'], ['compartías', 'you used to share'], ['compartía', 's/he used to share'],
        ['compartíamos', 'we used to share'], ['compartían', 'they used to share'],
    ]),
    simpleVerb('bromear', 'to joke, to kid', [
        ['bromear', 'to joke'], ['bromeado', 'joked'], ['bromeando', 'joking'],
    ], [
        ['bromeo', 'I joke'], ['bromeas', 'you joke'], ['bromea', 's/he jokes'],
        ['bromeamos', 'we joke'], ['bromean', 'they joke'],
    ], [
        ['bromeé', 'I joked'], ['bromeaste', 'you joked'], ['bromeó', 's/he joked'],
        ['bromeamos', 'we joked'], ['bromearon', 'they joked'],
    ], [
        ['bromeaba', 'I used to joke'], ['bromeabas', 'you used to joke'], ['bromeaba', 's/he used to joke'],
        ['bromeábamos', 'we used to joke'], ['bromeaban', 'they used to joke'],
    ]),
    simpleVerb('brindar', 'to offer, to toast (a speech)', [
        ['brindar', 'to offer'], ['brindado', 'offered'], ['brindando', 'offering'],
    ], [
        ['brindo', 'I offer'], ['brindas', 'you offer'], ['brinda', 's/he offers'],
        ['brindamos', 'we offer'], ['brindan', 'they offer'],
    ], [
        ['brindé', 'I offered'], ['brindaste', 'you offered'], ['brindó', 's/he offered'],
        ['brindamos', 'we offered'], ['brindaron', 'they offered'],
    ], [
        ['brindaba', 'I used to offer'], ['brindabas', 'you used to offer'], ['brindaba', 's/he used to offer'],
        ['brindábamos', 'we used to offer'], ['brindaban', 'they used to offer'],
    ]),
    simpleVerb('sonar', 'to sound, to ring', [
        ['sonar', 'to sound'], ['sonado', 'sounded'], ['sonando', 'sounding'],
    ], [
        ['sueno', 'I sound'], ['suenas', 'you sound'], ['suena', 's/he sounds'],
        ['sonamos', 'we sound'], ['suenan', 'they sound'],
    ], [
        ['soné', 'I sounded'], ['sonaste', 'you sounded'], ['sonó', 's/he sounded'],
        ['sonamos', 'we sounded'], ['sonaron', 'they sounded'],
    ], [
        ['sonaba', 'I used to sound'], ['sonabas', 'you used to sound'], ['sonaba', 's/he used to sound'],
        ['sonábamos', 'we used to sound'], ['sonaban', 'they used to sound'],
    ]),
    simpleVerb('esforzarse', 'to make an effort, to try hard, to strive', [
        ['esforzarse', 'to make an effort'], ['esforzado', 'made an effort'], ['esforzando', 'making an effort'],
    ], [
        ['me esfuerzo', 'I make an effort'], ['te esfuerzas', 'you make an effort'], ['se esfuerza', 's/he makes an effort'],
        ['nos esforzamos', 'we make an effort'], ['se esfuerzan', 'they make an effort'],
    ], [
        ['me esforcé', 'I made an effort'], ['te esforzaste', 'you made an effort'], ['se esforzó', 's/he made an effort'],
        ['nos esforzamos', 'we made an effort'], ['se esforzaron', 'they made an effort'],
    ], [
        ['me esforzaba', 'I used to make an effort'], ['te esforzabas', 'you used to make an effort'], ['se esforzaba', 's/he used to make an effort'],
        ['nos esforzábamos', 'we used to make an effort'], ['se esforzaban', 'they used to make an effort'],
    ]),
    simpleVerb('cargar', 'to load, to charge (a battery, a phone)', [
        ['cargar', 'to load'], ['cargado', 'loaded'], ['cargando', 'loading'],
    ], [
        ['cargo', 'I load'], ['cargas', 'you load'], ['carga', 's/he loads'],
        ['cargamos', 'we load'], ['cargan', 'they load'],
    ], [
        ['cargué', 'I loaded'], ['cargaste', 'you loaded'], ['cargó', 's/he loaded'],
        ['cargamos', 'we loaded'], ['cargaron', 'they loaded'],
    ], [
        ['cargaba', 'I used to load'], ['cargabas', 'you used to load'], ['cargaba', 's/he used to load'],
        ['cargábamos', 'we used to load'], ['cargaban', 'they used to load'],
    ]),
    simpleVerb('organizar', 'to organize, to arrange', [
        ['organizar', 'to organize'], ['organizado', 'organized'], ['organizando', 'organizing'],
    ], [
        ['organizo', 'I organize'], ['organizas', 'you organize'], ['organiza', 's/he organizes'],
        ['organizamos', 'we organize'], ['organizan', 'they organize'],
    ], [
        ['organicé', 'I organized'], ['organizaste', 'you organized'], ['organizó', 's/he organized'],
        ['organizamos', 'we organized'], ['organizaron', 'they organized'],
    ], [
        ['organizaba', 'I used to organize'], ['organizabas', 'you used to organize'], ['organizaba', 's/he used to organize'],
        ['organizábamos', 'we used to organize'], ['organizaban', 'they used to organize'],
    ]),
    simpleVerb('exhibir', 'to exhibit, to display, to show', [
        ['exhibir', 'to exhibit'], ['exhibido', 'exhibited'], ['exhibiendo', 'exhibiting'],
    ], [
        ['exhibo', 'I exhibit'], ['exhibes', 'you exhibit'], ['exhibe', 's/he exhibits'],
        ['exhibimos', 'we exhibit'], ['exhiben', 'they exhibit'],
    ], [
        ['exhibí', 'I exhibited'], ['exhibiste', 'you exhibited'], ['exhibió', 's/he exhibited'],
        ['exhibimos', 'we exhibited'], ['exhibieron', 'they exhibited'],
    ], [
        ['exhibía', 'I used to exhibit'], ['exhibías', 'you used to exhibit'], ['exhibía', 's/he used to exhibit'],
        ['exhibíamos', 'we used to exhibit'], ['exhibían', 'they used to exhibit'],
    ]),
    simpleVerb('ofrecerse', 'to volunteer, to offer (to do something)', [
        ['ofrecerse', 'to volunteer'], ['ofrecido', 'volunteered'], ['ofreciendo', 'volunteering'],
    ], [
        ['me ofrezco', 'I volunteer'], ['te ofreces', 'you volunteer'], ['se ofrece', 's/he volunteers'],
        ['nos ofrecemos', 'we volunteer'], ['se ofrecen', 'they volunteer'],
    ], [
        ['me ofrecí', 'I volunteered'], ['te ofreciste', 'you volunteered'], ['se ofreció', 's/he volunteered'],
        ['nos ofrecimos', 'we volunteered'], ['se ofrecieron', 'they volunteered'],
    ], [
        ['me ofrecía', 'I used to volunteer'], ['te ofrecías', 'you used to volunteer'], ['se ofrecía', 's/he used to volunteer'],
        ['nos ofrecíamos', 'we used to volunteer'], ['se ofrecían', 'they used to volunteer'],
    ]),
    simpleVerb('cortarse', 'to cut (oneself), to get one\'s hair cut', [
        ['cortarse', 'to cut oneself'], ['cortado', 'cut'], ['cortando', 'cutting'],
    ], [
        ['me corto', 'I cut myself'], ['te cortas', 'you cut yourself'], ['se corta', 's/he cuts him/herself'],
        ['nos cortamos', 'we cut ourselves'], ['se cortan', 'they cut themselves'],
    ], [
        ['me corté', 'I cut myself'], ['te cortaste', 'you cut yourself'], ['se cortó', 's/he cut him/herself'],
        ['nos cortamos', 'we cut ourselves'], ['se cortaron', 'they cut themselves'],
    ], [
        ['me cortaba', 'I used to cut myself'], ['te cortabas', 'you used to cut yourself'], ['se cortaba', 's/he used to cut him/herself'],
        ['nos cortábamos', 'we used to cut ourselves'], ['se cortaban', 'they used to cut themselves'],
    ]),
    simpleVerb('memorizar', 'to memorize, to learn by heart', [
        ['memorizar', 'to memorize'], ['memorizado', 'memorized'], ['memorizando', 'memorizing'],
    ], [
        ['memorizo', 'I memorize'], ['memorizas', 'you memorize'], ['memoriza', 's/he memorizes'],
        ['memorizamos', 'we memorize'], ['memorizan', 'they memorize'],
    ], [
        ['memoricé', 'I memorized'], ['memorizaste', 'you memorized'], ['memorizó', 's/he memorized'],
        ['memorizamos', 'we memorized'], ['memorizaron', 'they memorized'],
    ], [
        ['memorizaba', 'I used to memorize'], ['memorizabas', 'you used to memorize'], ['memorizaba', 's/he used to memorize'],
        ['memorizábamos', 'we used to memorize'], ['memorizaban', 'they used to memorize'],
    ]),
    simpleVerb('agregar', 'to add', [
        ['agregar', 'to add'], ['agregado', 'added'], ['agregando', 'adding'],
    ], [
        ['agrego', 'I add'], ['agregas', 'you add'], ['agrega', 's/he adds'],
        ['agregamos', 'we add'], ['agregan', 'they add'],
    ], [
        ['agregué', 'I added'], ['agregaste', 'you added'], ['agregó', 's/he added'],
        ['agregamos', 'we added'], ['agregaron', 'they added'],
    ], [
        ['agregaba', 'I used to add'], ['agregabas', 'you used to add'], ['agregaba', 's/he used to add'],
        ['agregábamos', 'we used to add'], ['agregaban', 'they used to add'],
    ]),
    simpleVerb('sumar', 'to add (up), to total', [
        ['sumar', 'to add up'], ['sumado', 'added up'], ['sumando', 'adding up'],
    ], [
        ['sumo', 'I add up'], ['sumas', 'you add up'], ['suma', 's/he adds up'],
        ['sumamos', 'we add up'], ['suman', 'they add up'],
    ], [
        ['sumé', 'I added up'], ['sumaste', 'you added up'], ['sumó', 's/he added up'],
        ['sumamos', 'we added up'], ['sumaron', 'they added up'],
    ], [
        ['sumaba', 'I used to add up'], ['sumabas', 'you used to add up'], ['sumaba', 's/he used to add up'],
        ['sumábamos', 'we used to add up'], ['sumaban', 'they used to add up'],
    ]),
    simpleVerb('añadir', 'to add', [
        ['añadir', 'to add'], ['añadido', 'added'], ['añadiendo', 'adding'],
    ], [
        ['añado', 'I add'], ['añades', 'you add'], ['añade', 's/he adds'],
        ['añadimos', 'we add'], ['añaden', 'they add'],
    ], [
        ['añadí', 'I added'], ['añadiste', 'you added'], ['añadió', 's/he added'],
        ['añadimos', 'we added'], ['añadieron', 'they added'],
    ], [
        ['añadía', 'I used to add'], ['añadías', 'you used to add'], ['añadía', 's/he used to add'],
        ['añadíamos', 'we used to add'], ['añadían', 'they used to add'],
    ]),
    simpleVerb('describir', 'to describe', [
        ['describir', 'to describe'], ['descrito', 'described'], ['describiendo', 'describing'],
    ], [
        ['describo', 'I describe'], ['describes', 'you describe'], ['describe', 's/he describes'],
        ['describimos', 'we describe'], ['describen', 'they describe'],
    ], [
        ['describí', 'I described'], ['describiste', 'you described'], ['describió', 's/he described'],
        ['describimos', 'we described'], ['describieron', 'they described'],
    ], [
        ['describía', 'I used to describe'], ['describías', 'you used to describe'], ['describía', 's/he used to describe'],
        ['describíamos', 'we used to describe'], ['describían', 'they used to describe'],
    ]),
    simpleVerb('felicitar', 'to congratulate', [
        ['felicitar', 'to congratulate'], ['felicitado', 'congratulated'], ['felicitando', 'congratulating'],
    ], [
        ['felicito', 'I congratulate'], ['felicitas', 'you congratulate'], ['felicita', 's/he congratulates'],
        ['felicitamos', 'we congratulate'], ['felicitan', 'they congratulate'],
    ], [
        ['felicité', 'I congratulated'], ['felicitaste', 'you congratulated'], ['felicitó', 's/he congratulated'],
        ['felicitamos', 'we congratulated'], ['felicitaron', 'they congratulated'],
    ], [
        ['felicitaba', 'I used to congratulate'], ['felicitabas', 'you used to congratulate'], ['felicitaba', 's/he used to congratulate'],
        ['felicitábamos', 'we used to congratulate'], ['felicitaban', 'they used to congratulate'],
    ]),
    simpleVerb('entregar', 'to deliver, to give, to submit', [
        ['entregar', 'to deliver'], ['entregado', 'delivered'], ['entregando', 'delivering'],
    ], [
        ['entrego', 'I deliver'], ['entregas', 'you deliver'], ['entrega', 's/he delivers'],
        ['entregamos', 'we deliver'], ['entregan', 'they deliver'],
    ], [
        ['entregué', 'I delivered'], ['entregaste', 'you delivered'], ['entregó', 's/he delivered'],
        ['entregamos', 'we delivered'], ['entregaron', 'they delivered'],
    ], [
        ['entregaba', 'I used to deliver'], ['entregabas', 'you used to deliver'], ['entregaba', 's/he used to deliver'],
        ['entregábamos', 'we used to deliver'], ['entregaban', 'they used to deliver'],
    ]),
    simpleVerb('colorear', 'to color', [
        ['colorear', 'to color'], ['coloreado', 'colored'], ['coloreando', 'coloring'],
    ], [
        ['coloreo', 'I color'], ['coloreas', 'you color'], ['colorea', 's/he colors'],
        ['coloreamos', 'we color'], ['colorean', 'they color'],
    ], [
        ['coloreé', 'I colored'], ['coloreaste', 'you colored'], ['coloreó', 's/he colored'],
        ['coloreamos', 'we colored'], ['colorearon', 'they colored'],
    ], [
        ['coloreaba', 'I used to color'], ['coloreabas', 'you used to color'], ['coloreaba', 's/he used to color'],
        ['coloreábamos', 'we used to color'], ['coloreaban', 'they used to color'],
    ]),
    simpleVerb('discutir', 'to argue, to have a fight, to discuss', [
        ['discutir', 'to argue'], ['discutido', 'argued'], ['discutiendo', 'arguing'],
    ], [
        ['discuto', 'I argue'], ['discutes', 'you argue'], ['discute', 's/he argues'],
        ['discutimos', 'we argue'], ['discuten', 'they argue'],
    ], [
        ['discutí', 'I argued'], ['discutiste', 'you argued'], ['discutió', 's/he argued'],
        ['discutimos', 'we argued'], ['discutieron', 'they argued'],
    ], [
        ['discutía', 'I used to argue'], ['discutías', 'you used to argue'], ['discutía', 's/he used to argue'],
        ['discutíamos', 'we used to argue'], ['discutían', 'they used to argue'],
    ]),
    simpleVerb('refugiarse', 'to take shelter, to take refuge, to hide', [
        ['refugiarse', 'to take shelter'], ['refugiado', 'taken shelter'], ['refugiando', 'taking shelter'],
    ], [
        ['me refugio', 'I take shelter'], ['te refugias', 'you take shelter'], ['se refugia', 's/he takes shelter'],
        ['nos refugiamos', 'we take shelter'], ['se refugian', 'they take shelter'],
    ], [
        ['me refugié', 'I took shelter'], ['te refugiaste', 'you took shelter'], ['se refugió', 's/he took shelter'],
        ['nos refugiamos', 'we took shelter'], ['se refugiaron', 'they took shelter'],
    ], [
        ['me refugiaba', 'I used to take shelter'], ['te refugiabas', 'you used to take shelter'], ['se refugiaba', 's/he used to take shelter'],
        ['nos refugiábamos', 'we used to take shelter'], ['se refugiaban', 'they used to take shelter'],
    ]),
    simpleVerb('alegrar', 'to make happy, to cheer up', [
        ['alegrar', 'to cheer up'], ['alegrado', 'cheered up'], ['alegrando', 'cheering up'],
    ], [
        ['alegro', 'I cheer up'], ['alegras', 'you cheer up'], ['alegra', 's/he cheers up'],
        ['alegramos', 'we cheer up'], ['alegran', 'they cheer up'],
    ], [
        ['alegré', 'I cheered up'], ['alegraste', 'you cheered up'], ['alegró', 's/he cheered up'],
        ['alegramos', 'we cheered up'], ['alegraron', 'they cheered up'],
    ], [
        ['alegraba', 'I used to cheer up'], ['alegrabas', 'you used to cheer up'], ['alegraba', 's/he used to cheer up'],
        ['alegrábamos', 'we used to cheer up'], ['alegraban', 'they used to cheer up'],
    ]),
    simpleVerb('alegrarse', 'to be happy, to be glad', [
        ['alegrarse', 'to be glad'], ['alegrado', 'been glad'], ['alegrando', 'being glad'],
    ], [
        ['me alegro', 'I am glad'], ['te alegras', 'you are glad'], ['se alegra', 's/he is glad'],
        ['nos alegramos', 'we are glad'], ['se alegran', 'they are glad'],
    ], [
        ['me alegré', 'I was glad'], ['te alegraste', 'you were glad'], ['se alegró', 's/he was glad'],
        ['nos alegramos', 'we were glad'], ['se alegraron', 'they were glad'],
    ], [
        ['me alegraba', 'I used to be glad'], ['te alegrabas', 'you used to be glad'], ['se alegraba', 's/he used to be glad'],
        ['nos alegrábamos', 'we used to be glad'], ['se alegraban', 'they used to be glad'],
    ]),
    simpleVerb('fotografiar', 'to photograph, to take a picture of', [
        ['fotografiar', 'to photograph'], ['fotografiado', 'photographed'], ['fotografiando', 'photographing'],
    ], [
        ['fotografío', 'I photograph'], ['fotografías', 'you photograph'], ['fotografía', 's/he photographs'],
        ['fotografiamos', 'we photograph'], ['fotografían', 'they photograph'],
    ], [
        ['fotografié', 'I photographed'], ['fotografiaste', 'you photographed'], ['fotografió', 's/he photographed'],
        ['fotografiamos', 'we photographed'], ['fotografiaron', 'they photographed'],
    ], [
        ['fotografiaba', 'I used to photograph'], ['fotografiabas', 'you used to photograph'], ['fotografiaba', 's/he used to photograph'],
        ['fotografiábamos', 'we used to photograph'], ['fotografiaban', 'they used to photograph'],
    ]),
    simpleVerb('programar', 'to program, to schedule, to set', [
        ['programar', 'to program'], ['programado', 'programmed'], ['programando', 'programming'],
    ], [
        ['programo', 'I program'], ['programas', 'you program'], ['programa', 's/he programs'],
        ['programamos', 'we program'], ['programan', 'they program'],
    ], [
        ['programé', 'I programmed'], ['programaste', 'you programmed'], ['programó', 's/he programmed'],
        ['programamos', 'we programmed'], ['programaron', 'they programmed'],
    ], [
        ['programaba', 'I used to program'], ['programabas', 'you used to program'], ['programaba', 's/he used to program'],
        ['programábamos', 'we used to program'], ['programaban', 'they used to program'],
    ]),
    simpleVerb('seleccionar', 'to select', [
        ['seleccionar', 'to select'], ['seleccionado', 'selected'], ['seleccionando', 'selecting'],
    ], [
        ['selecciono', 'I select'], ['seleccionas', 'you select'], ['selecciona', 's/he selects'],
        ['seleccionamos', 'we select'], ['seleccionan', 'they select'],
    ], [
        ['seleccioné', 'I selected'], ['seleccionaste', 'you selected'], ['seleccionó', 's/he selected'],
        ['seleccionamos', 'we selected'], ['seleccionaron', 'they selected'],
    ], [
        ['seleccionaba', 'I used to select'], ['seleccionabas', 'you used to select'], ['seleccionaba', 's/he used to select'],
        ['seleccionábamos', 'we used to select'], ['seleccionaban', 'they used to select'],
    ]),
    simpleVerb('avergonzarse', 'to be ashamed, to be embarrassed', [
        ['avergonzarse', 'to be ashamed'], ['avergonzado', 'been ashamed'], ['avergonzando', 'being ashamed'],
    ], [
        ['me avergüenzo', 'I am ashamed'], ['te avergüenzas', 'you are ashamed'], ['se avergüenza', 's/he is ashamed'],
        ['nos avergonzamos', 'we are ashamed'], ['se avergüenzan', 'they are ashamed'],
    ], [
        ['me avergoncé', 'I was ashamed'], ['te avergonzaste', 'you were ashamed'], ['se avergonzó', 's/he was ashamed'],
        ['nos avergonzamos', 'we were ashamed'], ['se avergonzaron', 'they were ashamed'],
    ], [
        ['me avergonzaba', 'I used to be ashamed'], ['te avergonzabas', 'you used to be ashamed'], ['se avergonzaba', 's/he used to be ashamed'],
        ['nos avergonzábamos', 'we used to be ashamed'], ['se avergonzaban', 'they used to be ashamed'],
    ]),
    simpleVerb('vacunar', 'to vaccinate', [
        ['vacunar', 'to vaccinate'], ['vacunado', 'vaccinated'], ['vacunando', 'vaccinating'],
    ], [
        ['vacuno', 'I vaccinate'], ['vacunas', 'you vaccinate'], ['vacuna', 's/he vaccinates'],
        ['vacunamos', 'we vaccinate'], ['vacunan', 'they vaccinate'],
    ], [
        ['vacuné', 'I vaccinated'], ['vacunaste', 'you vaccinated'], ['vacunó', 's/he vaccinated'],
        ['vacunamos', 'we vaccinated'], ['vacunaron', 'they vaccinated'],
    ], [
        ['vacunaba', 'I used to vaccinate'], ['vacunabas', 'you used to vaccinate'], ['vacunaba', 's/he used to vaccinate'],
        ['vacunábamos', 'we used to vaccinate'], ['vacunaban', 'they used to vaccinate'],
    ]),
    simpleVerb('vacunarse', 'to get vaccinated', [
        ['vacunarse', 'to get vaccinated'], ['vacunado', 'gotten vaccinated'], ['vacunando', 'getting vaccinated'],
    ], [
        ['me vacuno', 'I get vaccinated'], ['te vacunas', 'you get vaccinated'], ['se vacuna', 's/he gets vaccinated'],
        ['nos vacunamos', 'we get vaccinated'], ['se vacunan', 'they get vaccinated'],
    ], [
        ['me vacuné', 'I got vaccinated'], ['te vacunaste', 'you got vaccinated'], ['se vacunó', 's/he got vaccinated'],
        ['nos vacunamos', 'we got vaccinated'], ['se vacunaron', 'they got vaccinated'],
    ], [
        ['me vacunaba', 'I used to get vaccinated'], ['te vacunabas', 'you used to get vaccinated'], ['se vacunaba', 's/he used to get vaccinated'],
        ['nos vacunábamos', 'we used to get vaccinated'], ['se vacunaban', 'they used to get vaccinated'],
    ]),
    simpleVerb('simplificar', 'to simplify', [
        ['simplificar', 'to simplify'], ['simplificado', 'simplified'], ['simplificando', 'simplifying'],
    ], [
        ['simplifico', 'I simplify'], ['simplificas', 'you simplify'], ['simplifica', 's/he simplifies'],
        ['simplificamos', 'we simplify'], ['simplifican', 'they simplify'],
    ], [
        ['simplifiqué', 'I simplified'], ['simplificaste', 'you simplified'], ['simplificó', 's/he simplified'],
        ['simplificamos', 'we simplified'], ['simplificaron', 'they simplified'],
    ], [
        ['simplificaba', 'I used to simplify'], ['simplificabas', 'you used to simplify'], ['simplificaba', 's/he used to simplify'],
        ['simplificábamos', 'we used to simplify'], ['simplificaban', 'they used to simplify'],
    ]),
    simpleVerb('comentar', 'to comment, to mention, to discuss', [
        ['comentar', 'to comment'], ['comentado', 'commented'], ['comentando', 'commenting'],
    ], [
        ['comento', 'I comment'], ['comentas', 'you comment'], ['comenta', 's/he comments'],
        ['comentamos', 'we comment'], ['comentan', 'they comment'],
    ], [
        ['comenté', 'I commented'], ['comentaste', 'you commented'], ['comentó', 's/he commented'],
        ['comentamos', 'we commented'], ['comentaron', 'they commented'],
    ], [
        ['comentaba', 'I used to comment'], ['comentabas', 'you used to comment'], ['comentaba', 's/he used to comment'],
        ['comentábamos', 'we used to comment'], ['comentaban', 'they used to comment'],
    ]),
    simpleVerb('corregir', 'to correct', [
        ['corregir', 'to correct'], ['corregido', 'corrected'], ['corrigiendo', 'correcting'],
    ], [
        ['corrijo', 'I correct'], ['corriges', 'you correct'], ['corrige', 's/he corrects'],
        ['corregimos', 'we correct'], ['corrigen', 'they correct'],
    ], [
        ['corregí', 'I corrected'], ['corregiste', 'you corrected'], ['corrigió', 's/he corrected'],
        ['corregimos', 'we corrected'], ['corrigieron', 'they corrected'],
    ], [
        ['corregía', 'I used to correct'], ['corregías', 'you used to correct'], ['corregía', 's/he used to correct'],
        ['corregíamos', 'we used to correct'], ['corregían', 'they used to correct'],
    ]),
    simpleVerb('acertar', 'to get right, to guess correctly, to hit (a target)', [
        ['acertar', 'to get it right'], ['acertado', 'gotten it right'], ['acertando', 'getting it right'],
    ], [
        ['acierto', 'I get it right'], ['aciertas', 'you get it right'], ['acierta', 's/he gets it right'],
        ['acertamos', 'we get it right'], ['aciertan', 'they get it right'],
    ], [
        ['acerté', 'I got it right'], ['acertaste', 'you got it right'], ['acertó', 's/he got it right'],
        ['acertamos', 'we got it right'], ['acertaron', 'they got it right'],
    ], [
        ['acertaba', 'I used to get it right'], ['acertabas', 'you used to get it right'], ['acertaba', 's/he used to get it right'],
        ['acertábamos', 'we used to get it right'], ['acertaban', 'they used to get it right'],
    ]),
    simpleVerb('ensayar', 'to rehearse, to practice, to test', [
        ['ensayar', 'to rehearse'], ['ensayado', 'rehearsed'], ['ensayando', 'rehearsing'],
    ], [
        ['ensayo', 'I rehearse'], ['ensayas', 'you rehearse'], ['ensaya', 's/he rehearses'],
        ['ensayamos', 'we rehearse'], ['ensayan', 'they rehearse'],
    ], [
        ['ensayé', 'I rehearsed'], ['ensayaste', 'you rehearsed'], ['ensayó', 's/he rehearsed'],
        ['ensayamos', 'we rehearsed'], ['ensayaron', 'they rehearsed'],
    ], [
        ['ensayaba', 'I used to rehearse'], ['ensayabas', 'you used to rehearse'], ['ensayaba', 's/he used to rehearse'],
        ['ensayábamos', 'we used to rehearse'], ['ensayaban', 'they used to rehearse'],
    ]),
    simpleVerb('ordenar', 'to sort, to put in order, to tidy, to order', [
        ['ordenar', 'to sort'], ['ordenado', 'sorted'], ['ordenando', 'sorting'],
    ], [
        ['ordeno', 'I sort'], ['ordenas', 'you sort'], ['ordena', 's/he sorts'],
        ['ordenamos', 'we sort'], ['ordenan', 'they sort'],
    ], [
        ['ordené', 'I sorted'], ['ordenaste', 'you sorted'], ['ordenó', 's/he sorted'],
        ['ordenamos', 'we sorted'], ['ordenaron', 'they sorted'],
    ], [
        ['ordenaba', 'I used to sort'], ['ordenabas', 'you used to sort'], ['ordenaba', 's/he used to sort'],
        ['ordenábamos', 'we used to sort'], ['ordenaban', 'they used to sort'],
    ]),
    simpleVerb('calcular', 'to calculate, to estimate', [
        ['calcular', 'to calculate'], ['calculado', 'calculated'], ['calculando', 'calculating'],
    ], [
        ['calculo', 'I calculate'], ['calculas', 'you calculate'], ['calcula', 's/he calculates'],
        ['calculamos', 'we calculate'], ['calculan', 'they calculate'],
    ], [
        ['calculé', 'I calculated'], ['calculaste', 'you calculated'], ['calculó', 's/he calculated'],
        ['calculamos', 'we calculated'], ['calcularon', 'they calculated'],
    ], [
        ['calculaba', 'I used to calculate'], ['calculabas', 'you used to calculate'], ['calculaba', 's/he used to calculate'],
        ['calculábamos', 'we used to calculate'], ['calculaban', 'they used to calculate'],
    ]),
    simpleVerb('dudar', 'to doubt', [
        ['dudar', 'to doubt'], ['dudado', 'doubted'], ['dudando', 'doubting'],
    ], [
        ['dudo', 'I doubt'], ['dudas', 'you doubt'], ['duda', 's/he doubts'],
        ['dudamos', 'we doubt'], ['dudan', 'they doubt'],
    ], [
        ['dudé', 'I doubted'], ['dudaste', 'you doubted'], ['dudó', 's/he doubted'],
        ['dudamos', 'we doubted'], ['dudaron', 'they doubted'],
    ], [
        ['dudaba', 'I used to doubt'], ['dudabas', 'you used to doubt'], ['dudaba', 's/he used to doubt'],
        ['dudábamos', 'we used to doubt'], ['dudaban', 'they used to doubt'],
    ]),
    simpleVerb('aplicar', 'to apply', [
        ['aplicar', 'to apply'], ['aplicado', 'applied'], ['aplicando', 'applying'],
    ], [
        ['aplico', 'I apply'], ['aplicas', 'you apply'], ['aplica', 's/he applies'],
        ['aplicamos', 'we apply'], ['aplican', 'they apply'],
    ], [
        ['apliqué', 'I applied'], ['aplicaste', 'you applied'], ['aplicó', 's/he applied'],
        ['aplicamos', 'we applied'], ['aplicaron', 'they applied'],
    ], [
        ['aplicaba', 'I used to apply'], ['aplicabas', 'you used to apply'], ['aplicaba', 's/he used to apply'],
        ['aplicábamos', 'we used to apply'], ['aplicaban', 'they used to apply'],
    ]),
    simpleVerb('regar', 'to water (plants)', [
        ['regar', 'to water'], ['regado', 'watered'], ['regando', 'watering'],
    ], [
        ['riego', 'I water'], ['riegas', 'you water'], ['riega', 's/he waters'],
        ['regamos', 'we water'], ['riegan', 'they water'],
    ], [
        ['regué', 'I watered'], ['regaste', 'you watered'], ['regó', 's/he watered'],
        ['regamos', 'we watered'], ['regaron', 'they watered'],
    ], [
        ['regaba', 'I used to water'], ['regabas', 'you used to water'], ['regaba', 's/he used to water'],
        ['regábamos', 'we used to water'], ['regaban', 'they used to water'],
    ]),
    simpleVerb('plantar', 'to plant', [
        ['plantar', 'to plant'], ['plantado', 'planted'], ['plantando', 'planting'],
    ], [
        ['planto', 'I plant'], ['plantas', 'you plant'], ['planta', 's/he plants'],
        ['plantamos', 'we plant'], ['plantan', 'they plant'],
    ], [
        ['planté', 'I planted'], ['plantaste', 'you planted'], ['plantó', 's/he planted'],
        ['plantamos', 'we planted'], ['plantaron', 'they planted'],
    ], [
        ['plantaba', 'I used to plant'], ['plantabas', 'you used to plant'], ['plantaba', 's/he used to plant'],
        ['plantábamos', 'we used to plant'], ['plantaban', 'they used to plant'],
    ]),
    simpleVerb('hornear', 'to bake', [
        ['hornear', 'to bake'], ['horneado', 'baked'], ['horneando', 'baking'],
    ], [
        ['horneo', 'I bake'], ['horneas', 'you bake'], ['hornea', 's/he bakes'],
        ['horneamos', 'we bake'], ['hornean', 'they bake'],
    ], [
        ['horneé', 'I baked'], ['horneaste', 'you baked'], ['horneó', 's/he baked'],
        ['horneamos', 'we baked'], ['hornearon', 'they baked'],
    ], [
        ['horneaba', 'I used to bake'], ['horneabas', 'you used to bake'], ['horneaba', 's/he used to bake'],
        ['horneábamos', 'we used to bake'], ['horneaban', 'they used to bake'],
    ]),
    simpleVerb('borrar', 'to delete, to erase', [
        ['borrar', 'to delete'], ['borrado', 'deleted'], ['borrando', 'deleting'],
    ], [
        ['borro', 'I delete'], ['borras', 'you delete'], ['borra', 's/he deletes'],
        ['borramos', 'we delete'], ['borran', 'they delete'],
    ], [
        ['borré', 'I deleted'], ['borraste', 'you deleted'], ['borró', 's/he deleted'],
        ['borramos', 'we deleted'], ['borraron', 'they deleted'],
    ], [
        ['borraba', 'I used to delete'], ['borrabas', 'you used to delete'], ['borraba', 's/he used to delete'],
        ['borrábamos', 'we used to delete'], ['borraban', 'they used to delete'],
    ]),
    simpleVerb('quemar', 'to burn', [
        ['quemar', 'to burn'], ['quemado', 'burned'], ['quemando', 'burning'],
    ], [
        ['quemo', 'I burn'], ['quemas', 'you burn'], ['quema', 's/he burns'],
        ['quemamos', 'we burn'], ['queman', 'they burn'],
    ], [
        ['quemé', 'I burned'], ['quemaste', 'you burned'], ['quemó', 's/he burned'],
        ['quemamos', 'we burned'], ['quemaron', 'they burned'],
    ], [
        ['quemaba', 'I used to burn'], ['quemabas', 'you used to burn'], ['quemaba', 's/he used to burn'],
        ['quemábamos', 'we used to burn'], ['quemaban', 'they used to burn'],
    ]),
    simpleVerb('quemarse', 'to get burned, to burn oneself', [
        ['quemarse', 'to get burned'], ['quemado', 'burned'], ['quemando', 'burning'],
    ], [
        ['me quemo', 'I get burned'], ['te quemas', 'you get burned'], ['se quema', 's/he gets burned'],
        ['nos quemamos', 'we get burned'], ['se queman', 'they get burned'],
    ], [
        ['me quemé', 'I got burned'], ['te quemaste', 'you got burned'], ['se quemó', 's/he got burned'],
        ['nos quemamos', 'we got burned'], ['se quemaron', 'they got burned'],
    ], [
        ['me quemaba', 'I used to get burned'], ['te quemabas', 'you used to get burned'], ['se quemaba', 's/he used to get burned'],
        ['nos quemábamos', 'we used to get burned'], ['se quemaban', 'they used to get burned'],
    ]),
    simpleVerb('oler', 'to smell', [
        ['oler', 'to smell'], ['olido', 'smelled'], ['oliendo', 'smelling'],
    ], [
        ['huelo', 'I smell'], ['hueles', 'you smell'], ['huele', 's/he smells'],
        ['olemos', 'we smell'], ['huelen', 'they smell'],
    ], [
        ['olí', 'I smelled'], ['oliste', 'you smelled'], ['olió', 's/he smelled'],
        ['olimos', 'we smelled'], ['olieron', 'they smelled'],
    ], [
        ['olía', 'I used to smell'], ['olías', 'you used to smell'], ['olía', 's/he used to smell'],
        ['olíamos', 'we used to smell'], ['olían', 'they used to smell'],
    ]),
    simpleVerb('estornudar', 'to sneeze', [
        ['estornudar', 'to sneeze'], ['estornudado', 'sneezed'], ['estornudando', 'sneezing'],
    ], [
        ['estornudo', 'I sneeze'], ['estornudas', 'you sneeze'], ['estornuda', 's/he sneezes'],
        ['estornudamos', 'we sneeze'], ['estornudan', 'they sneeze'],
    ], [
        ['estornudé', 'I sneezed'], ['estornudaste', 'you sneezed'], ['estornudó', 's/he sneezed'],
        ['estornudamos', 'we sneezed'], ['estornudaron', 'they sneezed'],
    ], [
        ['estornudaba', 'I used to sneeze'], ['estornudabas', 'you used to sneeze'], ['estornudaba', 's/he used to sneeze'],
        ['estornudábamos', 'we used to sneeze'], ['estornudaban', 'they used to sneeze'],
    ]),
    simpleVerb('saltear', 'to stir-fry, to sauté', [
        ['saltear', 'to stir-fry'], ['salteado', 'stir-fried'], ['salteando', 'stir-frying'],
    ], [
        ['salteo', 'I stir-fry'], ['salteas', 'you stir-fry'], ['saltea', 's/he stir-fries'],
        ['salteamos', 'we stir-fry'], ['saltean', 'they stir-fry'],
    ], [
        ['salteé', 'I stir-fried'], ['salteaste', 'you stir-fried'], ['salteó', 's/he stir-fried'],
        ['salteamos', 'we stir-fried'], ['saltearon', 'they stir-fried'],
    ], [
        ['salteaba', 'I used to stir-fry'], ['salteabas', 'you used to stir-fry'], ['salteaba', 's/he used to stir-fry'],
        ['salteábamos', 'we used to stir-fry'], ['salteaban', 'they used to stir-fry'],
    ]),
    simpleVerb('cometer', 'to commit (a mistake, a crime)', [
        ['cometer', 'to commit'], ['cometido', 'committed'], ['cometiendo', 'committing'],
    ], [
        ['cometo', 'I commit'], ['cometes', 'you commit'], ['comete', 's/he commits'],
        ['cometemos', 'we commit'], ['cometen', 'they commit'],
    ], [
        ['cometí', 'I committed'], ['cometiste', 'you committed'], ['cometió', 's/he committed'],
        ['cometimos', 'we committed'], ['cometieron', 'they committed'],
    ], [
        ['cometía', 'I used to commit'], ['cometías', 'you used to commit'], ['cometía', 's/he used to commit'],
        ['cometíamos', 'we used to commit'], ['cometían', 'they used to commit'],
    ]),
    simpleVerb('calentar', 'to heat, to warm up', [
        ['calentar', 'to heat'], ['calentado', 'heated'], ['calentando', 'heating'],
    ], [
        ['caliento', 'I heat'], ['calientas', 'you heat'], ['calienta', 's/he heats'],
        ['calentamos', 'we heat'], ['calientan', 'they heat'],
    ], [
        ['calenté', 'I heated'], ['calentaste', 'you heated'], ['calentó', 's/he heated'],
        ['calentamos', 'we heated'], ['calentaron', 'they heated'],
    ], [
        ['calentaba', 'I used to heat'], ['calentabas', 'you used to heat'], ['calentaba', 's/he used to heat'],
        ['calentábamos', 'we used to heat'], ['calentaban', 'they used to heat'],
    ]),
    simpleVerb('calentarse', 'to get hot, to warm up', [
        ['calentarse', 'to get hot'], ['calentado', 'heated'], ['calentando', 'heating up'],
    ], [
        ['me caliento', 'I warm up'], ['te calientas', 'you warm up'], ['se calienta', 's/he/it warms up'],
        ['nos calentamos', 'we warm up'], ['se calientan', 'they warm up'],
    ], [
        ['me calenté', 'I warmed up'], ['te calentaste', 'you warmed up'], ['se calentó', 's/he/it warmed up'],
        ['nos calentamos', 'we warmed up'], ['se calentaron', 'they warmed up'],
    ], [
        ['me calentaba', 'I used to warm up'], ['te calentabas', 'you used to warm up'], ['se calentaba', 's/he/it used to warm up'],
        ['nos calentábamos', 'we used to warm up'], ['se calentaban', 'they used to warm up'],
    ]),
    simpleVerb('descontar', 'to discount, to deduct, to take off', [
        ['descontar', 'to discount'], ['descontado', 'discounted'], ['descontando', 'discounting'],
    ], [
        ['descuento', 'I discount'], ['descuentas', 'you discount'], ['descuenta', 's/he discounts'],
        ['descontamos', 'we discount'], ['descuentan', 'they discount'],
    ], [
        ['desconté', 'I discounted'], ['descontaste', 'you discounted'], ['descontó', 's/he discounted'],
        ['descontamos', 'we discounted'], ['descontaron', 'they discounted'],
    ], [
        ['descontaba', 'I used to discount'], ['descontabas', 'you used to discount'], ['descontaba', 's/he used to discount'],
        ['descontábamos', 'we used to discount'], ['descontaban', 'they used to discount'],
    ]),
    simpleVerb('arruinar', 'to ruin, to spoil, to wreck', [
        ['arruinar', 'to ruin'], ['arruinado', 'ruined'], ['arruinando', 'ruining'],
    ], [
        ['arruino', 'I ruin'], ['arruinas', 'you ruin'], ['arruina', 's/he ruins'],
        ['arruinamos', 'we ruin'], ['arruinan', 'they ruin'],
    ], [
        ['arruiné', 'I ruined'], ['arruinaste', 'you ruined'], ['arruinó', 's/he ruined'],
        ['arruinamos', 'we ruined'], ['arruinaron', 'they ruined'],
    ], [
        ['arruinaba', 'I used to ruin'], ['arruinabas', 'you used to ruin'], ['arruinaba', 's/he used to ruin'],
        ['arruinábamos', 'we used to ruin'], ['arruinaban', 'they used to ruin'],
    ]),
    simpleVerb('tranquilizar', 'to calm down, to reassure', [
        ['tranquilizar', 'to calm down'], ['tranquilizado', 'calmed down'], ['tranquilizando', 'calming down'],
    ], [
        ['tranquilizo', 'I calm down'], ['tranquilizas', 'you calm down'], ['tranquiliza', 's/he calms down'],
        ['tranquilizamos', 'we calm down'], ['tranquilizan', 'they calm down'],
    ], [
        ['tranquilicé', 'I calmed down'], ['tranquilizaste', 'you calmed down'], ['tranquilizó', 's/he calmed down'],
        ['tranquilizamos', 'we calmed down'], ['tranquilizaron', 'they calmed down'],
    ], [
        ['tranquilizaba', 'I used to calm down'], ['tranquilizabas', 'you used to calm down'], ['tranquilizaba', 's/he used to calm down'],
        ['tranquilizábamos', 'we used to calm down'], ['tranquilizaban', 'they used to calm down'],
    ]),
    simpleVerb('tranquilizarse', 'to calm down, to relax', [
        ['tranquilizarse', 'to calm down'], ['tranquilizado', 'calmed down'], ['tranquilizando', 'calming down'],
    ], [
        ['me tranquilizo', 'I calm down'], ['te tranquilizas', 'you calm down'], ['se tranquiliza', 's/he calms down'],
        ['nos tranquilizamos', 'we calm down'], ['se tranquilizan', 'they calm down'],
    ], [
        ['me tranquilicé', 'I calmed down'], ['te tranquilizaste', 'you calmed down'], ['se tranquilizó', 's/he calmed down'],
        ['nos tranquilizamos', 'we calmed down'], ['se tranquilizaron', 'they calmed down'],
    ], [
        ['me tranquilizaba', 'I used to calm down'], ['te tranquilizabas', 'you used to calm down'], ['se tranquilizaba', 's/he used to calm down'],
        ['nos tranquilizábamos', 'we used to calm down'], ['se tranquilizaban', 'they used to calm down'],
    ]),
    simpleVerb('proponer', 'to propose, to suggest', [
        ['proponer', 'to propose'], ['propuesto', 'proposed'], ['proponiendo', 'proposing'],
    ], [
        ['propongo', 'I propose'], ['propones', 'you propose'], ['propone', 's/he proposes'],
        ['proponemos', 'we propose'], ['proponen', 'they propose'],
    ], [
        ['propuse', 'I proposed'], ['propusiste', 'you proposed'], ['propuso', 's/he proposed'],
        ['propusimos', 'we proposed'], ['propusieron', 'they proposed'],
    ], [
        ['proponía', 'I used to propose'], ['proponías', 'you used to propose'], ['proponía', 's/he used to propose'],
        ['proponíamos', 'we used to propose'], ['proponían', 'they used to propose'],
    ]),
    simpleVerb('proponerse', 'to set out to, to make up your mind to', [
        ['proponerse', 'to set out to'], ['propuesto', 'set out to'], ['proponiendo', 'setting out to'],
    ], [
        ['me propongo', 'I set out to'], ['te propones', 'you set out to'], ['se propone', 's/he sets out to'],
        ['nos proponemos', 'we set out to'], ['se proponen', 'they set out to'],
    ], [
        ['me propuse', 'I set out to'], ['te propusiste', 'you set out to'], ['se propuso', 's/he set out to'],
        ['nos propusimos', 'we set out to'], ['se propusieron', 'they set out to'],
    ], [
        ['me proponía', 'I used to set out to'], ['te proponías', 'you used to set out to'], ['se proponía', 's/he used to set out to'],
        ['nos proponíamos', 'we used to set out to'], ['se proponían', 'they used to set out to'],
    ]),
    simpleVerb('contener', 'to contain, to hold back', [
        ['contener', 'to contain'], ['contenido', 'contained'], ['conteniendo', 'containing'],
    ], [
        ['contengo', 'I contain'], ['contienes', 'you contain'], ['contiene', 's/he contains'],
        ['contenemos', 'we contain'], ['contienen', 'they contain'],
    ], [
        ['contuve', 'I contained'], ['contuviste', 'you contained'], ['contuvo', 's/he contained'],
        ['contuvimos', 'we contained'], ['contuvieron', 'they contained'],
    ], [
        ['contenía', 'I used to contain'], ['contenías', 'you used to contain'], ['contenía', 's/he used to contain'],
        ['conteníamos', 'we used to contain'], ['contenían', 'they used to contain'],
    ]),
    simpleVerb('sacudir', 'to dust, to shake', [
        ['sacudir', 'to dust'], ['sacudido', 'dusted'], ['sacudiendo', 'dusting'],
    ], [
        ['sacudo', 'I dust'], ['sacudes', 'you dust'], ['sacude', 's/he dusts'],
        ['sacudimos', 'we dust'], ['sacuden', 'they dust'],
    ], [
        ['sacudí', 'I dusted'], ['sacudiste', 'you dusted'], ['sacudió', 's/he dusted'],
        ['sacudimos', 'we dusted'], ['sacudieron', 'they dusted'],
    ], [
        ['sacudía', 'I used to dust'], ['sacudías', 'you used to dust'], ['sacudía', 's/he used to dust'],
        ['sacudíamos', 'we used to dust'], ['sacudían', 'they used to dust'],
    ]),
    simpleVerb('aspirar', 'to vacuum, to inhale, to aspire', [
        ['aspirar', 'to vacuum'], ['aspirado', 'vacuumed'], ['aspirando', 'vacuuming'],
    ], [
        ['aspiro', 'I vacuum'], ['aspiras', 'you vacuum'], ['aspira', 's/he vacuums'],
        ['aspiramos', 'we vacuum'], ['aspiran', 'they vacuum'],
    ], [
        ['aspiré', 'I vacuumed'], ['aspiraste', 'you vacuumed'], ['aspiró', 's/he vacuumed'],
        ['aspiramos', 'we vacuumed'], ['aspiraron', 'they vacuumed'],
    ], [
        ['aspiraba', 'I used to vacuum'], ['aspirabas', 'you used to vacuum'], ['aspiraba', 's/he used to vacuum'],
        ['aspirábamos', 'we used to vacuum'], ['aspiraban', 'they used to vacuum'],
    ]),
    simpleVerb('equivocarse', 'to be wrong, to make a mistake', [
        ['equivocarse', 'to be wrong'], ['equivocado', 'been wrong'], ['equivocando', 'being wrong'],
    ], [
        ['me equivoco', 'I am wrong'], ['te equivocas', 'you are wrong'], ['se equivoca', 's/he is wrong'],
        ['nos equivocamos', 'we are wrong'], ['se equivocan', 'they are wrong'],
    ], [
        ['me equivoqué', 'I made a mistake'], ['te equivocaste', 'you made a mistake'], ['se equivocó', 's/he made a mistake'],
        ['nos equivocamos', 'we made a mistake'], ['se equivocaron', 'they made a mistake'],
    ], [
        ['me equivocaba', 'I used to make mistakes'], ['te equivocabas', 'you used to make mistakes'], ['se equivocaba', 's/he used to make mistakes'],
        ['nos equivocábamos', 'we used to make mistakes'], ['se equivocaban', 'they used to make mistakes'],
    ]),
    simpleVerb('prometer', 'to promise', [
        ['prometer', 'to promise'], ['prometido', 'promised'], ['prometiendo', 'promising'],
    ], [
        ['prometo', 'I promise'], ['prometes', 'you promise'], ['promete', 's/he promises'],
        ['prometemos', 'we promise'], ['prometen', 'they promise'],
    ], [
        ['prometí', 'I promised'], ['prometiste', 'you promised'], ['prometió', 's/he promised'],
        ['prometimos', 'we promised'], ['prometieron', 'they promised'],
    ], [
        ['prometía', 'I used to promise'], ['prometías', 'you used to promise'], ['prometía', 's/he used to promise'],
        ['prometíamos', 'we used to promise'], ['prometían', 'they used to promise'],
    ]),
    simpleVerb('agradecer', 'to thank, to be grateful for', [
        ['agradecer', 'to thank'], ['agradecido', 'thanked'], ['agradeciendo', 'thanking'],
    ], [
        ['agradezco', 'I thank'], ['agradeces', 'you thank'], ['agradece', 's/he thanks'],
        ['agradecemos', 'we thank'], ['agradecen', 'they thank'],
    ], [
        ['agradecí', 'I thanked'], ['agradeciste', 'you thanked'], ['agradeció', 's/he thanked'],
        ['agradecimos', 'we thanked'], ['agradecieron', 'they thanked'],
    ], [
        ['agradecía', 'I used to thank'], ['agradecías', 'you used to thank'], ['agradecía', 's/he used to thank'],
        ['agradecíamos', 'we used to thank'], ['agradecían', 'they used to thank'],
    ]),
    simpleVerb('principiar', 'to begin (formal, rare)', [
        ['principiar', 'to begin'], ['principiado', 'begun'], ['principiando', 'beginning'],
    ], [
        ['principio', 'I begin'], ['principias', 'you begin'], ['principia', 's/he begins'],
        ['principiamos', 'we begin'], ['principian', 'they begin'],
    ], [
        ['principié', 'I began'], ['principiaste', 'you began'], ['principió', 's/he began'],
        ['principiamos', 'we began'], ['principiaron', 'they began'],
    ], [
        ['principiaba', 'I used to begin'], ['principiabas', 'you used to begin'], ['principiaba', 's/he used to begin'],
        ['principiábamos', 'we used to begin'], ['principiaban', 'they used to begin'],
    ]),
    simpleVerb('identificar', 'to identify', [
        ['identificar', 'to identify'], ['identificado', 'identified'], ['identificando', 'identifying'],
    ], [
        ['identifico', 'I identify'], ['identificas', 'you identify'], ['identifica', 's/he identifies'],
        ['identificamos', 'we identify'], ['identifican', 'they identify'],
    ], [
        ['identifiqué', 'I identified'], ['identificaste', 'you identified'], ['identificó', 's/he identified'],
        ['identificamos', 'we identified'], ['identificaron', 'they identified'],
    ], [
        ['identificaba', 'I used to identify'], ['identificabas', 'you used to identify'], ['identificaba', 's/he used to identify'],
        ['identificábamos', 'we used to identify'], ['identificaban', 'they used to identify'],
    ]),
    simpleVerb('enfermarse', 'to get sick', [
        ['enfermarse', 'to get sick'], ['enfermado', 'gotten sick'], ['enfermando', 'getting sick'],
    ], [
        ['me enfermo', 'I get sick'], ['te enfermas', 'you get sick'], ['se enferma', 's/he gets sick'],
        ['nos enfermamos', 'we get sick'], ['se enferman', 'they get sick'],
    ], [
        ['me enfermé', 'I got sick'], ['te enfermaste', 'you got sick'], ['se enfermó', 's/he got sick'],
        ['nos enfermamos', 'we got sick'], ['se enfermaron', 'they got sick'],
    ], [
        ['me enfermaba', 'I used to get sick'], ['te enfermabas', 'you used to get sick'], ['se enfermaba', 's/he used to get sick'],
        ['nos enfermábamos', 'we used to get sick'], ['se enfermaban', 'they used to get sick'],
    ]),
    simpleVerb('condimentar', 'to season, to flavor', [
        ['condimentar', 'to season'], ['condimentado', 'seasoned'], ['condimentando', 'seasoning'],
    ], [
        ['condimento', 'I season'], ['condimentas', 'you season'], ['condimenta', 's/he seasons'],
        ['condimentamos', 'we season'], ['condimentan', 'they season'],
    ], [
        ['condimenté', 'I seasoned'], ['condimentaste', 'you seasoned'], ['condimentó', 's/he seasoned'],
        ['condimentamos', 'we seasoned'], ['condimentaron', 'they seasoned'],
    ], [
        ['condimentaba', 'I used to season'], ['condimentabas', 'you used to season'], ['condimentaba', 's/he used to season'],
        ['condimentábamos', 'we used to season'], ['condimentaban', 'they used to season'],
    ]),
    simpleVerb('sazonar', 'to season', [
        ['sazonar', 'to season'], ['sazonado', 'seasoned'], ['sazonando', 'seasoning'],
    ], [
        ['sazono', 'I season'], ['sazonas', 'you season'], ['sazona', 's/he seasons'],
        ['sazonamos', 'we season'], ['sazonan', 'they season'],
    ], [
        ['sazoné', 'I seasoned'], ['sazonaste', 'you seasoned'], ['sazonó', 's/he seasoned'],
        ['sazonamos', 'we seasoned'], ['sazonaron', 'they seasoned'],
    ], [
        ['sazonaba', 'I used to season'], ['sazonabas', 'you used to season'], ['sazonaba', 's/he used to season'],
        ['sazonábamos', 'we used to season'], ['sazonaban', 'they used to season'],
    ]),
    simpleVerb('actuar', 'to act, to perform', [
        ['actuar', 'to act'], ['actuado', 'acted'], ['actuando', 'acting'],
    ], [
        ['actúo', 'I act'], ['actúas', 'you act'], ['actúa', 's/he acts'],
        ['actuamos', 'we act'], ['actúan', 'they act'],
    ], [
        ['actué', 'I acted'], ['actuaste', 'you acted'], ['actuó', 's/he acted'],
        ['actuamos', 'we acted'], ['actuaron', 'they acted'],
    ], [
        ['actuaba', 'I used to act'], ['actuabas', 'you used to act'], ['actuaba', 's/he used to act'],
        ['actuábamos', 'we used to act'], ['actuaban', 'they used to act'],
    ]),
    simpleVerb('entretener', 'to entertain', [
        ['entretener', 'to entertain'], ['entretenido', 'entertained'], ['entreteniendo', 'entertaining'],
    ], [
        ['entretengo', 'I entertain'], ['entretienes', 'you entertain'], ['entretiene', 's/he entertains'],
        ['entretenemos', 'we entertain'], ['entretienen', 'they entertain'],
    ], [
        ['entretuve', 'I entertained'], ['entretuviste', 'you entertained'], ['entretuvo', 's/he entertained'],
        ['entretuvimos', 'we entertained'], ['entretuvieron', 'they entertained'],
    ], [
        ['entretenía', 'I used to entertain'], ['entretenías', 'you used to entertain'], ['entretenía', 's/he used to entertain'],
        ['entreteníamos', 'we used to entertain'], ['entretenían', 'they used to entertain'],
    ]),
    simpleVerb('mentir', 'to lie', [
        ['mentir', 'to lie'], ['mentido', 'lied'], ['mintiendo', 'lying'],
    ], [
        ['miento', 'I lie'], ['mientes', 'you lie'], ['miente', 's/he lies'],
        ['mentimos', 'we lie'], ['mienten', 'they lie'],
    ], [
        ['mentí', 'I lied'], ['mentiste', 'you lied'], ['mintió', 's/he lied'],
        ['mentimos', 'we lied'], ['mintieron', 'they lied'],
    ], [
        ['mentía', 'I used to lie'], ['mentías', 'you used to lie'], ['mentía', 's/he used to lie'],
        ['mentíamos', 'we used to lie'], ['mentían', 'they used to lie'],
    ]),
    simpleVerb('inventar', 'to invent', [
        ['inventar', 'to invent'], ['inventado', 'invented'], ['inventando', 'inventing'],
    ], [
        ['invento', 'I invent'], ['inventas', 'you invent'], ['inventa', 's/he invents'],
        ['inventamos', 'we invent'], ['inventan', 'they invent'],
    ], [
        ['inventé', 'I invented'], ['inventaste', 'you invented'], ['inventó', 's/he invented'],
        ['inventamos', 'we invented'], ['inventaron', 'they invented'],
    ], [
        ['inventaba', 'I used to invent'], ['inventabas', 'you used to invent'], ['inventaba', 's/he used to invent'],
        ['inventábamos', 'we used to invent'], ['inventaban', 'they used to invent'],
    ]),
    simpleVerb('adivinar', 'to guess', [
        ['adivinar', 'to guess'], ['adivinado', 'guessed'], ['adivinando', 'guessing'],
    ], [
        ['adivino', 'I guess'], ['adivinas', 'you guess'], ['adivina', 's/he guesses'],
        ['adivinamos', 'we guess'], ['adivinan', 'they guess'],
    ], [
        ['adiviné', 'I guessed'], ['adivinaste', 'you guessed'], ['adivinó', 's/he guessed'],
        ['adivinamos', 'we guessed'], ['adivinaron', 'they guessed'],
    ], [
        ['adivinaba', 'I used to guess'], ['adivinabas', 'you used to guess'], ['adivinaba', 's/he used to guess'],
        ['adivinábamos', 'we used to guess'], ['adivinaban', 'they used to guess'],
    ]),
    simpleVerb('explotar', 'to explode', [
        ['explotar', 'to explode'], ['explotado', 'exploded'], ['explotando', 'exploding'],
    ], [
        ['exploto', 'I explode'], ['explotas', 'you explode'], ['explota', 's/he explodes'],
        ['explotamos', 'we explode'], ['explotan', 'they explode'],
    ], [
        ['exploté', 'I exploded'], ['explotaste', 'you exploded'], ['explotó', 's/he exploded'],
        ['explotamos', 'we exploded'], ['explotaron', 'they exploded'],
    ], [
        ['explotaba', 'I used to explode'], ['explotabas', 'you used to explode'], ['explotaba', 's/he used to explode'],
        ['explotábamos', 'we used to explode'], ['explotaban', 'they used to explode'],
    ]),
    simpleVerb('habilitar', 'to enable', [
        ['habilitar', 'to enable'], ['habilitado', 'enabled'], ['habilitando', 'enabling'],
    ], [
        ['habilito', 'I enable'], ['habilitas', 'you enable'], ['habilita', 's/he enables'],
        ['habilitamos', 'we enable'], ['habilitan', 'they enable'],
    ], [
        ['habilité', 'I enabled'], ['habilitaste', 'you enabled'], ['habilitó', 's/he enabled'],
        ['habilitamos', 'we enabled'], ['habilitaron', 'they enabled'],
    ], [
        ['habilitaba', 'I used to enable'], ['habilitabas', 'you used to enable'], ['habilitaba', 's/he used to enable'],
        ['habilitábamos', 'we used to enable'], ['habilitaban', 'they used to enable'],
    ]),
    simpleVerb('investigar', 'to investigate', [
        ['investigar', 'to investigate'], ['investigado', 'investigated'], ['investigando', 'investigating'],
    ], [
        ['investigo', 'I investigate'], ['investigas', 'you investigate'], ['investiga', 's/he investigates'],
        ['investigamos', 'we investigate'], ['investigan', 'they investigate'],
    ], [
        ['investigué', 'I investigated'], ['investigaste', 'you investigated'], ['investigó', 's/he investigated'],
        ['investigamos', 'we investigated'], ['investigaron', 'they investigated'],
    ], [
        ['investigaba', 'I used to investigate'], ['investigabas', 'you used to investigate'], ['investigaba', 's/he used to investigate'],
        ['investigábamos', 'we used to investigate'], ['investigaban', 'they used to investigate'],
    ]),
    simpleVerb('debilitar', 'to weaken', [
        ['debilitar', 'to weaken'], ['debilitado', 'weakened'], ['debilitando', 'weakening'],
    ], [
        ['debilito', 'I weaken'], ['debilitas', 'you weaken'], ['debilita', 's/he weakens'],
        ['debilitamos', 'we weaken'], ['debilitan', 'they weaken'],
    ], [
        ['debilité', 'I weakened'], ['debilitaste', 'you weakened'], ['debilitó', 's/he weakened'],
        ['debilitamos', 'we weakened'], ['debilitaron', 'they weakened'],
    ], [
        ['debilitaba', 'I used to weaken'], ['debilitabas', 'you used to weaken'], ['debilitaba', 's/he used to weaken'],
        ['debilitábamos', 'we used to weaken'], ['debilitaban', 'they used to weaken'],
    ]),
    simpleVerb('funcionar', 'to function', [
        ['funcionar', 'to function'], ['funcionado', 'functioned'], ['funcionando', 'functioning'],
    ], [
        ['funciono', 'I function'], ['funcionas', 'you function'], ['funciona', 's/he functions'],
        ['funcionamos', 'we function'], ['funcionan', 'they function'],
    ], [
        ['funcioné', 'I functioned'], ['funcionaste', 'you functioned'], ['funcionó', 's/he functioned'],
        ['funcionamos', 'we functioned'], ['funcionaron', 'they functioned'],
    ], [
        ['funcionaba', 'I used to function'], ['funcionabas', 'you used to function'], ['funcionaba', 's/he used to function'],
        ['funcionábamos', 'we used to function'], ['funcionaban', 'they used to function'],
    ]),
]
