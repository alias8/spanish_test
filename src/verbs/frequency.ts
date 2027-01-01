// Approximate real-world Spanish usage frequency, most common first. Not exact —
// based on general corpus-frequency knowledge, good enough for a rough sort.
const FREQUENCY_ORDER = [
    'ser', 'estar', 'haber', 'tener', 'hacer', 'poder', 'decir', 'ir', 'ver', 'dar', 'poner',
    'saber', 'querer', 'llegar', 'pasar', 'deber', 'quedar', 'creer', 'hablar', 'llevar', 'dejar',
    'seguir', 'llamar', 'venir', 'pensar', 'salir', 'irse', 'volver', 'tomar', 'conocer', 'vivir', 'sentir', 'sentirse',
    'entender', 'buscar', 'encontrar', 'encontrarse', 'trabajar', 'escribir', 'empezar', 'continuar', 'esperar', 'perder', 'pedir', 'prestar', 'pedir prestado', 'recibir',
    'recordar', 'olvidar', 'terminar', 'permitir', 'conseguir', 'comenzar', 'servir', 'funcionar', 'sacar', 'quitar', 'tirar', 'necesitar', 'requerir', 'exigir', 'jugar', 'cerrar',
    'contar', 'mirar', 'tratar', 'intentar', 'cambiar', 'leer', 'caer', 'caerse', 'traer', 'morir', 'entrar', 'subir', 'bajar', 'existir', 'durar',
    'mantener', 'sostener', 'contener', 'guardar', 'resultar', 'presentar', 'actuar', 'ofrecer', 'ofrecerse', 'prometer', 'mentir', 'entregar', 'mostrar', 'mover', 'levantar', 'crear', 'abrir', 'considerar', 'calcular', 'oír', 'escuchar', 'acabar', 'convertir', 'ganar',
    'formar', 'partir', 'aceptar', 'acordar', 'ceder', 'realizar', 'suponer', 'proponer', 'proponerse', 'convenir', 'comprender', 'dudar', 'lograr', 'acertar', 'adivinar', 'equivocarse', 'desear', 'explicar', 'simplificar', 'describir', 'discutir', 'comentar', 'evitar', 'resolver', 'preguntar', 'tocar',
    'reconocer', 'identificar', 'estudiar', 'investigar', 'alcanzar', 'nacer', 'crecer', 'amanecer', 'anochecer', 'dirigir', 'correr', 'saltar', 'utilizar', 'aplicar', 'pagar', 'vender', 'contratar', 'alquilar', 'compartir', 'ayudar', 'socorrer', 'apoyar', 'aconsejar', 'perdonar', 'agradecer', 'respetar', 'comer', 'dormir',
    'usar', 'recoger', 'cargar', 'soler', 'parecer', 'sonar', 'decidir', 'insistir', 'producir', 'diseñar', 'inventar', 'programar', 'causar', 'ocurrir', 'desaparecer', 'probar', 'oler', 'revisar', 'cometer', 'corregir', 'gustar', 'faltar', 'molestar', 'sentarse', 'ponerse', 'acercarse', 'amar',
    'encantar', 'sorprender', 'alegrar', 'alegrarse', 'invitar', 'felicitar', 'regalar', 'brindar', 'enseñar', 'aprender', 'practicar', 'ensayar', 'esforzarse', 'quedarse', 'mudarse', 'acordarse', 'almorzar', 'acostarse', 'despertar', 'despertarse', 'levantarse',
    'subirse', 'bajarse', 'ducharse', 'lavar', 'lavarse', 'mojar', 'mojarse', 'vestirse', 'cepillarse', 'casarse', 'cuidarse', 'divertirse', 'aburrir', 'aburrirse', 'cansar', 'enojarse', 'enfadarse', 'avergonzarse', 'quejarse', 'criticar',
    'olvidarse', 'temer', 'preocupar', 'preocuparse', 'asustar', 'asustarse', 'tranquilizar', 'tranquilizarse', 'confundirse', 'dormirse', 'responder', 'cuidar', 'romper', 'romperse', 'arruinar', 'dañar', 'debilitar', 'golpear', 'lastimar', 'lastimarse', 'cortarse', 'herir', 'herirse', 'fracturarse', 'vendar', 'arreglar', 'robar', 'esconder', 'refugiarse', 'gastar', 'descontar', 'depositar', 'preparar', 'agregar', 'añadir', 'organizar', 'ordenar', 'parar', 'apurar', 'apurarse', 'beber',
    'repetir', 'memorizar', 'copiar', 'imprimir', 'apagar', 'descargar', 'habilitar', 'borrar', 'encender', 'reír', 'sonreír', 'llorar', 'lamentar', 'colgar', 'mandar', 'rezar', 'enviar', 'contactar', 'visitar', 'explorar', 'exhibir', 'experimentar', 'aprobar', 'regresar',
    'reservar', 'cantar', 'pintar', 'limpiar', 'barrer', 'sacudir', 'aspirar', 'regar', 'plantar', 'cocinar', 'calentar', 'calentarse', 'hornear', 'quemar', 'quemarse', 'conducir', 'manejar', 'chocar', 'explotar', 'caminar', 'pasear', 'girar', 'doblar', 'comprar', 'dibujar', 'colorear', 'fotografiar', 'coleccionar', 'planear',
    'completar', 'sumar', 'reunir', 'repartir', 'satisfacer', 'montar', 'navegar', 'asar', 'saltear', 'sazonar', 'condimentar', 'pescar', 'reparar', 'amueblar', 'decorar', 'llenar', 'vaciar', 'acompañar', 'guiar', 'conversar',
    'bromear', 'festejar', 'disfrutar', 'entretener', 'desayunar', 'fumar', 'odiar', 'preferir', 'coger', 'agarrar', 'elegir', 'seleccionar', 'descansar', 'estresar', 'relajarse', 'respirar', 'enfermarse', 'estornudar', 'pesar', 'pesarse', 'doler', 'aliviar', 'vacunar', 'vacunarse', 'costar', 'principiar',
    'llover', 'nevar', 'congelar', 'entrenar', 'nadar', 'esquiar', 'patinar', 'hacer snowboard', 'acampar',
] as const

export const FREQUENCY_RANK: ReadonlyMap<string, number> = new Map(FREQUENCY_ORDER.map((infinitive, rank) => [infinitive, rank]))
