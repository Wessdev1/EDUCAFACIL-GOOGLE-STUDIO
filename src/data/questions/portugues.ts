import type { Question } from "./types";

/**
 * Língua Portuguesa — BNCC (EF01LP – EF09LP).
 * Progressão calibrada por ano letivo:
 *  1º alfabeto/sílabas · 2º plural/gênero · 3º acentos/substantivos
 *  4º verbos/conjugação · 5º gêneros textuais/sinônimos
 *  6º pronomes/pontuação · 7º advérbios/adjetivos · 8º conjunções/período
 *  9º modos verbais/figuras de linguagem
 */
const templatesByYear: Record<number, Omit<Question, "id">[]> = {
  1: [
    {
      type: "mcq",
      emoji: "🔤",
      statement: {
        pt: "Qual palavra começa com 'B'?",
        es: "¿Palabra con 'B'?",
        en: "Word starting with 'B'?",
      },
      options: [
        { pt: "Bola", es: "Bola", en: "Ball" },
        { pt: "Casa", es: "Casa", en: "House" },
        { pt: "Dado", es: "Dado", en: "Die" },
      ],
      answer: { pt: "Bola", es: "Bola", en: "Ball" },
      teacherNote: { pt: "Cartões com figuras.", es: "Tarjetas.", en: "Picture cards." },
      visualHint: "colorful ball",
      source: "BNCC EF01LP03",
    },
    {
      type: "mcq",
      emoji: "🅰️",
      statement: { pt: "Qual destas é uma vogal?", es: "¿Cuál es vocal?", en: "Which is a vowel?" },
      options: [
        { pt: "B", es: "B", en: "B" },
        { pt: "A", es: "A", en: "A" },
        { pt: "D", es: "D", en: "D" },
      ],
      answer: { pt: "A", es: "A", en: "A" },
      teacherNote: { pt: "Alfabeto colorido.", es: "Alfabeto.", en: "Alphabet." },
      visualHint: "vowels A E I O U",
      source: "BNCC EF01LP01",
    },
    {
      type: "fill",
      emoji: "✏️",
      statement: {
        pt: "Complete: A ___ mia. (gato/gata)",
        es: "La ___ maúlla.",
        en: "The ___ meows.",
      },
      answer: { pt: "gata", es: "gata", en: "cat" },
      teacherNote: { pt: "Concordância de gênero.", es: "Concordancia.", en: "Gender agreement." },
      visualHint: "friendly cat sitting",
      source: "BNCC EF01LP14",
    },
    {
      type: "mcq",
      emoji: "🎨",
      statement: {
        pt: "Quantas sílabas tem BONECA?",
        es: "¿Sílabas de MUÑECA?",
        en: "Syllables in bo-ne-ca?",
      },
      options: [
        { pt: "2", es: "2", en: "2" },
        { pt: "3", es: "3", en: "3" },
        { pt: "4", es: "4", en: "4" },
      ],
      answer: { pt: "3", es: "3", en: "3" },
      teacherNote: {
        pt: "Bata palmas por sílaba.",
        es: "Aplaude por sílaba.",
        en: "Clap per syllable.",
      },
      visualHint: "smiling doll",
      source: "BNCC EF01LP07",
    },
    {
      type: "mcq",
      emoji: "🐶",
      statement: { pt: "O cachorro faz:", es: "El perro hace:", en: "The dog says:" },
      options: [
        { pt: "Miau", es: "Miau", en: "Meow" },
        { pt: "Au au", es: "Guau", en: "Woof" },
        { pt: "Muu", es: "Muu", en: "Moo" },
      ],
      answer: { pt: "Au au", es: "Guau", en: "Woof" },
      teacherNote: { pt: "Imite sons.", es: "Imita sonidos.", en: "Imitate sounds." },
      visualHint: "cute dog barking",
      source: "BNCC EF01LP06",
    },
  ],
  2: [
    {
      type: "mcq",
      emoji: "📚",
      statement: { pt: "Plural de FLOR:", es: "Plural de FLOR:", en: "Plural of flower:" },
      options: [
        { pt: "Flors", es: "Flors", en: "Flors" },
        { pt: "Flores", es: "Flores", en: "Flowers" },
        { pt: "Floras", es: "Floras", en: "Floras" },
      ],
      answer: { pt: "Flores", es: "Flores", en: "Flowers" },
      teacherNote: { pt: "Ilustre com um jardim.", es: "Jardín.", en: "Garden." },
      visualHint: "bouquet of flowers",
      source: "BNCC EF02LP07",
    },
    {
      type: "fill",
      emoji: "📖",
      statement: {
        pt: "Complete: Meu ___ é azul. (livro)",
        es: "Mi ___ es azul.",
        en: "My ___ is blue.",
      },
      answer: { pt: "livro", es: "libro", en: "book" },
      teacherNote: {
        pt: "Use o livro como referência.",
        es: "Referencia visual.",
        en: "Show a book.",
      },
      visualHint: "blue book on table",
      source: "BNCC EF02LP03",
    },
    {
      type: "mcq",
      emoji: "🔤",
      statement: {
        pt: "Quantas letras tem ESCOLA?",
        es: "¿Letras de ESCUELA?",
        en: "Letters in SCHOOL?",
      },
      options: [
        { pt: "5", es: "6", en: "5" },
        { pt: "6", es: "7", en: "6" },
        { pt: "7", es: "8", en: "7" },
      ],
      answer: { pt: "6", es: "7", en: "6" },
      teacherNote: { pt: "Aponte cada letra.", es: "Señala.", en: "Point to each letter." },
      visualHint: "the word SCHOOL letter by letter",
      source: "BNCC EF02LP01",
    },
    {
      type: "mcq",
      emoji: "🚻",
      statement: {
        pt: "Qual é o feminino de MENINO?",
        es: "Femenino de NIÑO:",
        en: "Female form of BOY?",
      },
      options: [
        { pt: "Menina", es: "Niña", en: "Girl" },
        { pt: "Meninos", es: "Niños", en: "Boys" },
        { pt: "Meninão", es: "Niñote", en: "Big boy" },
      ],
      answer: { pt: "Menina", es: "Niña", en: "Girl" },
      teacherNote: { pt: "Flexão de gênero.", es: "Flexión de género.", en: "Gender inflection." },
      visualHint: "boy and girl standing side by side",
      source: "BNCC EF02LP07",
    },
    {
      type: "mcq",
      emoji: "🏷️",
      statement: {
        pt: "Nome de pessoa começa com letra:",
        es: "Nombres empiezan con:",
        en: "Names start with:",
      },
      options: [
        { pt: "Maiúscula", es: "Mayúscula", en: "Capital" },
        { pt: "Minúscula", es: "Minúscula", en: "Lowercase" },
        { pt: "Qualquer", es: "Cualquiera", en: "Any" },
      ],
      answer: { pt: "Maiúscula", es: "Mayúscula", en: "Capital" },
      teacherNote: { pt: "Reforce ao escrever nomes.", es: "Refuerza.", en: "Reinforce." },
      visualHint: "name tag with capital first letter",
      source: "BNCC EF02LP04",
    },
  ],
  3: [
    {
      type: "mcq",
      emoji: "📝",
      statement: {
        pt: "Qual palavra tem acento?",
        es: "¿Cuál lleva tilde?",
        en: "Which has an accent?",
      },
      options: [
        { pt: "Casa", es: "Casa", en: "House" },
        { pt: "Café", es: "Café", en: "Coffee" },
        { pt: "Bola", es: "Bola", en: "Ball" },
      ],
      answer: { pt: "Café", es: "Café", en: "Coffee" },
      teacherNote: {
        pt: "Marque o acento com cor.",
        es: "Destaca tilde.",
        en: "Highlight accent.",
      },
      visualHint: "coffee cup with word café",
      source: "BNCC EF03LP08",
    },
    {
      type: "open",
      emoji: "✍️",
      statement: {
        pt: "Escreva uma frase sobre sua família.",
        es: "Frase sobre tu familia.",
        en: "Sentence about your family.",
      },
      answer: { pt: "Resposta pessoal.", es: "Personal.", en: "Personal." },
      teacherNote: {
        pt: "Aceite frase simples ou desenho legendado.",
        es: "Frase o dibujo.",
        en: "Sentence or captioned drawing.",
      },
      visualHint: "happy family portrait",
      source: "BNCC EF03LP15",
    },
    {
      type: "mcq",
      emoji: "🅰️",
      statement: {
        pt: "Qual é substantivo próprio?",
        es: "¿Sustantivo propio?",
        en: "Which is a proper noun?",
      },
      options: [
        { pt: "menino", es: "niño", en: "boy" },
        { pt: "Pedro", es: "Pedro", en: "Peter" },
        { pt: "bola", es: "pelota", en: "ball" },
      ],
      answer: { pt: "Pedro", es: "Pedro", en: "Peter" },
      teacherNote: { pt: "Nomes começam com maiúscula.", es: "Mayúscula.", en: "Capital letter." },
      visualHint: "kid with name tag Peter",
      source: "BNCC EF03LP09",
    },
    {
      type: "mcq",
      emoji: "❓",
      statement: {
        pt: "Qual pontuação usamos numa pergunta?",
        es: "¿Puntuación para pregunta?",
        en: "Punctuation for a question?",
      },
      options: [
        { pt: ".", es: ".", en: "." },
        { pt: "?", es: "?", en: "?" },
        { pt: "!", es: "!", en: "!" },
      ],
      answer: { pt: "?", es: "?", en: "?" },
      teacherNote: {
        pt: "Leia frases interrogativas.",
        es: "Lee preguntas.",
        en: "Read questions aloud.",
      },
      visualHint: "question mark bubble",
      source: "BNCC EF03LP07",
    },
    {
      type: "mcq",
      emoji: "🎈",
      statement: {
        pt: "Diminutivo de CASA é:",
        es: "Diminutivo de CASA:",
        en: "Diminutive of CASA:",
      },
      options: [
        { pt: "Casona", es: "Casona", en: "Big house" },
        { pt: "Casinha", es: "Casita", en: "Little house" },
        { pt: "Casas", es: "Casas", en: "Houses" },
      ],
      answer: { pt: "Casinha", es: "Casita", en: "Little house" },
      teacherNote: { pt: "Sufixos -inho/-inha.", es: "Sufijos.", en: "Suffixes." },
      visualHint: "tiny cute house",
      source: "BNCC EF03LP12",
    },
  ],
  4: [
    {
      type: "mcq",
      emoji: "📖",
      statement: {
        pt: "Verbo em 'A menina pula a corda':",
        es: "Verbo en la frase:",
        en: "Verb in the sentence:",
      },
      options: [
        { pt: "menina", es: "niña", en: "girl" },
        { pt: "pula", es: "salta", en: "jumps" },
        { pt: "corda", es: "cuerda", en: "rope" },
      ],
      answer: { pt: "pula", es: "salta", en: "jumps" },
      teacherNote: { pt: "Verbo = ação.", es: "Verbo = acción.", en: "Verb = action." },
      visualHint: "girl jumping rope",
      source: "BNCC EF04LP04",
    },
    {
      type: "fill",
      emoji: "🔤",
      statement: {
        pt: "Complete: 'Nós ___ à escola.' (ir – presente)",
        es: "'Nosotros ___ a la escuela.'",
        en: "'We ___ to school.'",
      },
      answer: { pt: "vamos", es: "vamos", en: "go" },
      teacherNote: {
        pt: "Conjugação com tabela.",
        es: "Tabla de conjugación.",
        en: "Conjugation table.",
      },
      visualHint: "kids walking to school",
      source: "BNCC EF04LP06",
    },
    {
      type: "mcq",
      emoji: "🎯",
      statement: { pt: "Rima com CORAÇÃO:", es: "Rima con CORAZÓN:", en: "Rhyme with CORAÇÃO:" },
      options: [
        { pt: "gato", es: "gato", en: "cat" },
        { pt: "canção", es: "canción", en: "song" },
        { pt: "livro", es: "libro", en: "book" },
      ],
      answer: { pt: "canção", es: "canción", en: "song" },
      teacherNote: { pt: "Enfatize sonoridade final.", es: "Sonoridad final.", en: "End sound." },
      visualHint: "heart and music notes",
      source: "BNCC EF04LP24",
    },
    {
      type: "mcq",
      emoji: "📝",
      statement: { pt: "Qual é adjetivo?", es: "¿Adjetivo?", en: "Which is an adjective?" },
      options: [
        { pt: "correu", es: "corrió", en: "ran" },
        { pt: "bonito", es: "bonito", en: "pretty" },
        { pt: "mesa", es: "mesa", en: "table" },
      ],
      answer: { pt: "bonito", es: "bonito", en: "pretty" },
      teacherNote: {
        pt: "Adjetivo qualifica o substantivo.",
        es: "Adjetivo califica.",
        en: "Adjective describes.",
      },
      visualHint: "pretty flower with adjective label",
      source: "BNCC EF04LP08",
    },
    {
      type: "mcq",
      emoji: "🕐",
      statement: { pt: "Verbo no passado:", es: "Verbo en pasado:", en: "Verb in past tense:" },
      options: [
        { pt: "comer", es: "comer", en: "eat" },
        { pt: "comi", es: "comí", en: "ate" },
        { pt: "comerei", es: "comeré", en: "will eat" },
      ],
      answer: { pt: "comi", es: "comí", en: "ate" },
      teacherNote: { pt: "Tempos verbais.", es: "Tiempos verbales.", en: "Verb tenses." },
      visualHint: "clock going backward with food plate",
      source: "BNCC EF04LP06",
    },
  ],
  5: [
    {
      type: "mcq",
      emoji: "📚",
      statement: {
        pt: "Gênero textual de uma receita de bolo:",
        es: "Género de una receta:",
        en: "Genre of a recipe:",
      },
      options: [
        { pt: "Instrucional", es: "Instructivo", en: "Instructional" },
        { pt: "Narrativo", es: "Narrativo", en: "Narrative" },
        { pt: "Poético", es: "Poético", en: "Poetic" },
      ],
      answer: { pt: "Instrucional", es: "Instructivo", en: "Instructional" },
      teacherNote: { pt: "Traga uma receita real.", es: "Receta real.", en: "Real recipe." },
      visualHint: "chocolate cake recipe card",
      source: "BNCC EF05LP09",
    },
    {
      type: "open",
      emoji: "✍️",
      statement: {
        pt: "Reescreva no plural: 'O menino corre.'",
        es: "Plural: 'El niño corre.'",
        en: "Plural: 'The boy runs.'",
      },
      answer: { pt: "Os meninos correm.", es: "Los niños corren.", en: "The boys run." },
      teacherNote: {
        pt: "Concordância verbo–sujeito.",
        es: "Concordancia.",
        en: "Subject–verb agreement.",
      },
      visualHint: "three boys running",
      source: "BNCC EF05LP07",
    },
    {
      type: "mcq",
      emoji: "🔍",
      statement: { pt: "Sinônimo de FELIZ:", es: "Sinónimo de FELIZ:", en: "Synonym of HAPPY:" },
      options: [
        { pt: "Triste", es: "Triste", en: "Sad" },
        { pt: "Alegre", es: "Alegre", en: "Cheerful" },
        { pt: "Bravo", es: "Enojado", en: "Angry" },
      ],
      answer: { pt: "Alegre", es: "Alegre", en: "Cheerful" },
      teacherNote: { pt: "Expressões faciais.", es: "Caras.", en: "Facial expressions." },
      visualHint: "smiling happy face",
      source: "BNCC EF05LP04",
    },
    {
      type: "mcq",
      emoji: "📰",
      statement: {
        pt: "Onde geralmente lemos manchetes?",
        es: "¿Dónde hay titulares?",
        en: "Where do we read headlines?",
      },
      options: [
        { pt: "Jornal", es: "Periódico", en: "Newspaper" },
        { pt: "Cardápio", es: "Menú", en: "Menu" },
        { pt: "Bula", es: "Prospecto", en: "Leaflet" },
      ],
      answer: { pt: "Jornal", es: "Periódico", en: "Newspaper" },
      teacherNote: {
        pt: "Diferencie gêneros.",
        es: "Distingue géneros.",
        en: "Distinguish genres.",
      },
      visualHint: "newspaper front page",
      source: "BNCC EF05LP15",
    },
    {
      type: "mcq",
      emoji: "🧩",
      statement: { pt: "Antônimo de RÁPIDO:", es: "Antónimo de RÁPIDO:", en: "Antonym of FAST:" },
      options: [
        { pt: "Veloz", es: "Veloz", en: "Quick" },
        { pt: "Lento", es: "Lento", en: "Slow" },
        { pt: "Novo", es: "Nuevo", en: "New" },
      ],
      answer: { pt: "Lento", es: "Lento", en: "Slow" },
      teacherNote: { pt: "Pares de opostos.", es: "Opuestos.", en: "Opposites." },
      visualHint: "turtle and rabbit",
      source: "BNCC EF05LP04",
    },
  ],
  6: [
    {
      type: "mcq",
      emoji: "📖",
      statement: {
        pt: "Em 'O livro que li é ótimo', o pronome relativo é:",
        es: "Pronombre relativo:",
        en: "Relative pronoun:",
      },
      options: [
        { pt: "que", es: "que", en: "that" },
        { pt: "livro", es: "libro", en: "book" },
        { pt: "ótimo", es: "genial", en: "great" },
      ],
      answer: { pt: "que", es: "que", en: "that" },
      teacherNote: { pt: "Sublinhe o pronome.", es: "Subraya.", en: "Underline." },
      visualHint: "open book with glasses",
      source: "BNCC EF06LP04",
    },
    {
      type: "fill",
      emoji: "✏️",
      statement: {
        pt: "Complete: 'Que dia lindo___'",
        es: "'¡Qué día bonito___'",
        en: "'What a beautiful day___'",
      },
      answer: { pt: "!", es: "!", en: "!" },
      teacherNote: { pt: "Exclamação.", es: "Exclamación.", en: "Exclamation." },
      visualHint: "sun shining bright",
      source: "BNCC EF06LP12",
    },
    {
      type: "mcq",
      emoji: "📚",
      statement: {
        pt: "O texto que conta uma história é:",
        es: "Texto que cuenta historia:",
        en: "Text that tells a story:",
      },
      options: [
        { pt: "Narrativo", es: "Narrativo", en: "Narrative" },
        { pt: "Científico", es: "Científico", en: "Scientific" },
        { pt: "Publicitário", es: "Publicitario", en: "Advertisement" },
      ],
      answer: { pt: "Narrativo", es: "Narrativo", en: "Narrative" },
      teacherNote: {
        pt: "Estrutura narrativa.",
        es: "Estructura narrativa.",
        en: "Narrative structure.",
      },
      visualHint: "open storybook",
      source: "BNCC EF06LP26",
    },
    {
      type: "mcq",
      emoji: "🧠",
      statement: {
        pt: "Pronome pessoal do caso reto na 1ª pessoa do plural:",
        es: "1ª persona plural:",
        en: "1st person plural pronoun:",
      },
      options: [
        { pt: "eu", es: "yo", en: "I" },
        { pt: "nós", es: "nosotros", en: "we" },
        { pt: "eles", es: "ellos", en: "they" },
      ],
      answer: { pt: "nós", es: "nosotros", en: "we" },
      teacherNote: { pt: "Tabela de pronomes.", es: "Tabla.", en: "Pronoun chart." },
      visualHint: "group of friends together",
      source: "BNCC EF06LP06",
    },
    {
      type: "mcq",
      emoji: "📝",
      statement: {
        pt: "Qual é o substantivo coletivo de peixes?",
        es: "Colectivo de peces:",
        en: "Collective for fish:",
      },
      options: [
        { pt: "Cardume", es: "Cardumen", en: "School" },
        { pt: "Rebanho", es: "Rebaño", en: "Herd" },
        { pt: "Enxame", es: "Enjambre", en: "Swarm" },
      ],
      answer: { pt: "Cardume", es: "Cardumen", en: "School" },
      teacherNote: { pt: "Coletivos comuns.", es: "Colectivos.", en: "Common collectives." },
      visualHint: "school of fish underwater",
      source: "BNCC EF06LP03",
    },
  ],
  7: [
    {
      type: "mcq",
      emoji: "📝",
      statement: {
        pt: "Em 'Chove muito', 'muito' é:",
        es: "En 'Llueve mucho', 'mucho' es:",
        en: "In 'It rains a lot', 'a lot' is:",
      },
      options: [
        { pt: "Advérbio", es: "Adverbio", en: "Adverb" },
        { pt: "Adjetivo", es: "Adjetivo", en: "Adjective" },
        { pt: "Verbo", es: "Verbo", en: "Verb" },
      ],
      answer: { pt: "Advérbio", es: "Adverbio", en: "Adverb" },
      teacherNote: { pt: "Advérbio modifica verbo.", es: "Modifica verbo.", en: "Modifies verb." },
      visualHint: "heavy rain on window",
      source: "BNCC EF07LP06",
    },
    {
      type: "mcq",
      emoji: "✏️",
      statement: {
        pt: "Grau superlativo de BOM:",
        es: "Superlativo de BUENO:",
        en: "Superlative of GOOD:",
      },
      options: [
        { pt: "Melhor", es: "Mejor", en: "Better" },
        { pt: "Ótimo", es: "Óptimo", en: "Best" },
        { pt: "Bem", es: "Bien", en: "Well" },
      ],
      answer: { pt: "Ótimo", es: "Óptimo", en: "Best" },
      teacherNote: { pt: "Grau dos adjetivos.", es: "Grados.", en: "Adjective degrees." },
      visualHint: "trophy top ranking",
      source: "BNCC EF07LP07",
    },
    {
      type: "mcq",
      emoji: "📚",
      statement: {
        pt: "Numa notícia, o LEAD responde:",
        es: "El lead responde a:",
        en: "News lead answers:",
      },
      options: [
        {
          pt: "Quem, o quê, quando, onde, como, por quê",
          es: "Quién, qué, cuándo, dónde, cómo, por qué",
          en: "Who, what, when, where, why, how",
        },
        { pt: "Só quem", es: "Solo quién", en: "Only who" },
        { pt: "Só quando", es: "Solo cuándo", en: "Only when" },
      ],
      answer: {
        pt: "Quem, o quê, quando, onde, como, por quê",
        es: "Quién, qué, cuándo, dónde, cómo, por qué",
        en: "Who, what, when, where, why, how",
      },
      teacherNote: {
        pt: "Análise de manchetes.",
        es: "Analiza titulares.",
        en: "Analyze headlines.",
      },
      visualHint: "newspaper article top",
      source: "BNCC EF07LP12",
    },
    {
      type: "fill",
      emoji: "🔗",
      statement: {
        pt: "Complete: 'Estudei muito, ___ passei.' (conclusão)",
        es: "'Estudié mucho, ___ aprobé.'",
        en: "'I studied hard, ___ I passed.'",
      },
      answer: { pt: "portanto", es: "por lo tanto", en: "therefore" },
      teacherNote: {
        pt: "Conjunções conclusivas.",
        es: "Conclusivas.",
        en: "Conclusive conjunctions.",
      },
      visualHint: "student with graduation cap",
      source: "BNCC EF07LP05",
    },
    {
      type: "mcq",
      emoji: "🎭",
      statement: {
        pt: "Metáfora em 'Meu coração é um vulcão' compara:",
        es: "La metáfora compara:",
        en: "Metaphor compares:",
      },
      options: [
        { pt: "Coração e vulcão", es: "Corazón y volcán", en: "Heart and volcano" },
        { pt: "Fogo e água", es: "Fuego y agua", en: "Fire and water" },
        { pt: "Nada", es: "Nada", en: "Nothing" },
      ],
      answer: { pt: "Coração e vulcão", es: "Corazón y volcán", en: "Heart and volcano" },
      teacherNote: {
        pt: "Introduza figuras de linguagem.",
        es: "Figuras.",
        en: "Figures of speech.",
      },
      visualHint: "heart shaped as volcano",
      source: "BNCC EF07LP18",
    },
  ],
  8: [
    {
      type: "mcq",
      emoji: "🔤",
      statement: {
        pt: "Conjunção adversativa:",
        es: "Conjunción adversativa:",
        en: "Adversative conjunction:",
      },
      options: [
        { pt: "e", es: "y", en: "and" },
        { pt: "mas", es: "pero", en: "but" },
        { pt: "ou", es: "o", en: "or" },
      ],
      answer: { pt: "mas", es: "pero", en: "but" },
      teacherNote: { pt: "Pares de frases.", es: "Pares.", en: "Sentence pairs." },
      visualHint: "two arrows opposite",
      source: "BNCC EF08LP05",
    },
    {
      type: "mcq",
      emoji: "📖",
      statement: {
        pt: "Em 'A casa é bonita', o predicado é:",
        es: "Predicado en la frase:",
        en: "Predicate of the sentence:",
      },
      options: [
        { pt: "A casa", es: "La casa", en: "The house" },
        { pt: "é bonita", es: "es bonita", en: "is pretty" },
        { pt: "bonita", es: "bonita", en: "pretty" },
      ],
      answer: { pt: "é bonita", es: "es bonita", en: "is pretty" },
      teacherNote: {
        pt: "Sujeito × predicado.",
        es: "Sujeto vs predicado.",
        en: "Subject vs predicate.",
      },
      visualHint: "pretty house illustration",
      source: "BNCC EF08LP07",
    },
    {
      type: "mcq",
      emoji: "📝",
      statement: {
        pt: "Uma oração subordinada:",
        es: "Oración subordinada:",
        en: "Subordinate clause:",
      },
      options: [
        { pt: "Depende de outra", es: "Depende de otra", en: "Depends on another" },
        { pt: "É independente", es: "Es independiente", en: "Is independent" },
        { pt: "Não tem verbo", es: "Sin verbo", en: "Has no verb" },
      ],
      answer: { pt: "Depende de outra", es: "Depende de otra", en: "Depends on another" },
      teacherNote: {
        pt: "Períodos compostos.",
        es: "Períodos compuestos.",
        en: "Compound sentences.",
      },
      visualHint: "two puzzle pieces connected",
      source: "BNCC EF08LP06",
    },
    {
      type: "mcq",
      emoji: "🎯",
      statement: {
        pt: "Figura de linguagem em 'chorei rios de lágrimas':",
        es: "Figura en 'lloré ríos':",
        en: "Figure in 'cried rivers':",
      },
      options: [
        { pt: "Metáfora", es: "Metáfora", en: "Metaphor" },
        { pt: "Hipérbole", es: "Hipérbole", en: "Hyperbole" },
        { pt: "Onomatopeia", es: "Onomatopeya", en: "Onomatopoeia" },
      ],
      answer: { pt: "Hipérbole", es: "Hipérbole", en: "Hyperbole" },
      teacherNote: { pt: "Exagero intencional.", es: "Exageración.", en: "Exaggeration." },
      visualHint: "tearful eye river of tears cartoon",
      source: "BNCC EF08LP16",
    },
    {
      type: "mcq",
      emoji: "✏️",
      statement: {
        pt: "Qual palavra é acentuada por ser proparoxítona?",
        es: "¿Palabra proparoxítona?",
        en: "Which is proparoxytone?",
      },
      options: [
        { pt: "Café", es: "Café", en: "Café" },
        { pt: "Lâmpada", es: "Lámpara", en: "Lamp" },
        { pt: "Sofá", es: "Sofá", en: "Sofa" },
      ],
      answer: { pt: "Lâmpada", es: "Lámpara", en: "Lamp" },
      teacherNote: {
        pt: "Todas as proparoxítonas são acentuadas.",
        es: "Reglas de acentuación.",
        en: "All are stressed.",
      },
      visualHint: "glowing lamp",
      source: "BNCC EF08LP04",
    },
  ],
  9: [
    {
      type: "mcq",
      emoji: "📚",
      statement: {
        pt: "Em 'Espero que venhas', o modo verbal é:",
        es: "'Espero que vengas' está en:",
        en: "Mood of 'I hope you come':",
      },
      options: [
        { pt: "Indicativo", es: "Indicativo", en: "Indicative" },
        { pt: "Subjuntivo", es: "Subjuntivo", en: "Subjunctive" },
        { pt: "Imperativo", es: "Imperativo", en: "Imperative" },
      ],
      answer: { pt: "Subjuntivo", es: "Subjuntivo", en: "Subjunctive" },
      teacherNote: { pt: "Subjuntivo = incerteza/desejo.", es: "Deseo.", en: "Wish/uncertainty." },
      visualHint: "hopeful person at horizon",
      source: "BNCC EF09LP04",
    },
    {
      type: "mcq",
      emoji: "🎭",
      statement: {
        pt: "Antítese aparece em:",
        es: "La antítesis aparece en:",
        en: "Antithesis appears in:",
      },
      options: [
        {
          pt: "'Rir e chorar ao mesmo tempo'",
          es: "'Reír y llorar a la vez'",
          en: "'Laugh and cry at once'",
        },
        { pt: "'Céu azul e limpo'", es: "'Cielo azul'", en: "'Blue sky'" },
        { pt: "'Sol quente'", es: "'Sol cálido'", en: "'Warm sun'" },
      ],
      answer: {
        pt: "'Rir e chorar ao mesmo tempo'",
        es: "'Reír y llorar a la vez'",
        en: "'Laugh and cry at once'",
      },
      teacherNote: { pt: "Opostos juntos.", es: "Opuestos.", en: "Opposites together." },
      visualHint: "masks laughing and crying",
      source: "BNCC EF09LP08",
    },
    {
      type: "mcq",
      emoji: "📰",
      statement: {
        pt: "Argumento de autoridade cita:",
        es: "Argumento de autoridad cita:",
        en: "Authority argument cites:",
      },
      options: [
        { pt: "Um especialista", es: "Un experto", en: "An expert" },
        { pt: "Uma piada", es: "Un chiste", en: "A joke" },
        { pt: "Uma cor", es: "Un color", en: "A color" },
      ],
      answer: { pt: "Um especialista", es: "Un experto", en: "An expert" },
      teacherNote: { pt: "Argumentação em textos.", es: "Argumentación.", en: "Argumentation." },
      visualHint: "expert giving speech at podium",
      source: "BNCC EF09LP03",
    },
    {
      type: "mcq",
      emoji: "🎯",
      statement: {
        pt: "Voz passiva de 'O aluno leu o livro':",
        es: "Pasiva de 'El alumno leyó el libro':",
        en: "Passive of 'The student read the book':",
      },
      options: [
        {
          pt: "O livro foi lido pelo aluno",
          es: "El libro fue leído por el alumno",
          en: "The book was read by the student",
        },
        { pt: "O aluno lê o livro", es: "El alumno lee", en: "The student reads" },
        { pt: "O livro lê", es: "El libro lee", en: "The book reads" },
      ],
      answer: {
        pt: "O livro foi lido pelo aluno",
        es: "El libro fue leído por el alumno",
        en: "The book was read by the student",
      },
      teacherNote: {
        pt: "Transformação verbal.",
        es: "Transformación.",
        en: "Voice transformation.",
      },
      visualHint: "student reading book",
      source: "BNCC EF09LP05",
    },
    {
      type: "mcq",
      emoji: "📝",
      statement: {
        pt: "Coesão textual usa:",
        es: "La cohesión usa:",
        en: "Textual cohesion uses:",
      },
      options: [
        {
          pt: "Conectivos e referências",
          es: "Conectivos y referencias",
          en: "Connectors and references",
        },
        { pt: "Cores", es: "Colores", en: "Colors" },
        { pt: "Fotos", es: "Fotos", en: "Photos" },
      ],
      answer: {
        pt: "Conectivos e referências",
        es: "Conectivos y referencias",
        en: "Connectors and references",
      },
      teacherNote: {
        pt: "Refaça textos com conectivos.",
        es: "Reescribe.",
        en: "Rewrite with connectors.",
      },
      visualHint: "chain links representing cohesion",
      source: "BNCC EF09LP06",
    },
  ],
};

export function getPortugues(year: number): Question[] {
  const tpl = templatesByYear[year] ?? templatesByYear[5];
  const out: Question[] = [];
  let i = 1;
  while (out.length < 30) {
    out.push({ ...tpl[out.length % tpl.length], id: `port-${year}-${i++}` });
  }
  return out;
}
