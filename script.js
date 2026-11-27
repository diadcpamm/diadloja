// Banco de dados Cronos Horlogerie: 17 Relógios + 3 Artigos de Relojoaria (20 peças)
// Cada relógio possui opções configuráveis de pulseira: Aço, Couro e Silicone
const catalog = [
    {
        id: "rolex-submariner-bluesy",
        name: "Submariner Date 'Bluesy' Rolesor",
        brand: "Rolex",
        reference: "Ref. 126613LB",
        category: "Mergulho",
        basePrice: 118500.00,
        hasStraps: true,
        strapOptions: {
            "Aço Oystersteel": 0,
            "Couro Alligator Azul": -2400,
            "Silicone Oysterflex": -3100
        },
        image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Automático • Calibre 3235 • 300m • Aço Oystersteel e Ouro 18k",
        description: "Ícone absoluto da relojoaria de mergulho, o Submariner Date com mostrador azul royal e luneta Cerachrom unidirecional combina a robustez do aço Oystersteel com o brilho nobre do ouro amarelo 18 quilates.",
        distributor: "Boutique Geneve Brasil Ltda. — Distribuidora Oficial Autorizada (SP)",
        warranty: "5 Anos Garantia Internacional Rolex + Certificado COSC",
        specs: {
            "Movimento": "Mecânico de corda automática bidirecional (Perpetual)",
            "Calibre": "Manufacture Rolex 3235",
            "Reserva de Marcha": "Aproximadamente 70 horas",
            "Caixa": "41 mm em aço Oystersteel e ouro amarelo 18k",
            "Vidro": "Safira resistente a riscos com lente Cyclops sobre a data",
            "Estanqueidade": "300 metros / 1.000 pés (Coroa Triplock)"
        }
    },
    {
        id: "omega-seamaster-300m",
        name: "Seamaster Diver 300M Co-Axial",
        brand: "Omega",
        reference: "Ref. 210.30.42.20.03.001",
        category: "Mergulho",
        basePrice: 42900.00,
        hasStraps: true,
        strapOptions: {
            "Aço 316L": 0,
            "Couro Náutico Azul": -950,
            "Silicone Diver": -1400
        },
        image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Master Chronometer • Calibre 8800 • Mostrador Cerâmica Azul",
        description: "Equipado com mostrador em cerâmica azul polida com ondas gravadas a laser e válvula de escape de hélio cônica. Certificado pelo METAS para resistência magnética de até 15.000 gauss.",
        distributor: "Swatch Group Brasil Comércio de Relógios S.A.",
        warranty: "5 Anos Garantia Internacional Omega",
        specs: {
            "Movimento": "Automático com escape Co-Axial Master Chronometer",
            "Calibre": "Omega 8800 (35 rubis)",
            "Reserva de Marcha": "55 horas",
            "Caixa": "42 mm em Aço Inoxidável 316L",
            "Bisel": "Cerâmica azul com escala de mergulho em esmalte branco",
            "Estanqueidade": "300 metros / 30 ATM"
        }
    },
    {
        id: "patek-nautilus-5712",
        name: "Nautilus Moon Phases Blue Dial",
        brand: "Patek Philippe",
        reference: "Ref. 5712/1A-001",
        category: "Luxo Suíço",
        basePrice: 685000.00,
        hasStraps: true,
        strapOptions: {
            "Aço Integrado": 0,
            "Couro Alligator": -8500,
            "Silicone Composite": -9200
        },
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Micro-rotor Ouro 22k • Fases da Lua • Reserva de Marcha",
        description: "Obra-prima da alta relojoaria esportiva elegante, com caixa inspirada em escotilhas marítimas, mostrador azul-enegrecido com relevo horizontal e indicação analógica de data e fases da lua.",
        distributor: "Haute Horlogerie Genève Importadora Exclusiva",
        warranty: "Selo Patek Philippe • Garantia Vitalícia de Manutenção de Acervo",
        specs: {
            "Movimento": "Mecânico extrafino de corda automática",
            "Calibre": "240 PS IRM C LU com micro-rotor em ouro 22k",
            "Espessura da Caixa": "8,52 mm (Perfil Ultrafino)",
            "Diâmetro": "40 mm (10h–4h)",
            "Mostrador": "Azul degradê horizontal com índices em ouro branco",
            "Estanqueidade": "60 metros"
        }
    },
    {
        id: "audemars-royal-oak-blue",
        name: "Royal Oak Selfwinding Bleu Nuit",
        brand: "Audemars Piguet",
        reference: "Ref. 15510ST.OO.1320ST.06",
        category: "Luxo Suíço",
        basePrice: 348000.00,
        hasStraps: true,
        strapOptions: {
            "Aço Escovado": 0,
            "Couro Bezerro Azul": -4200,
            "Silicone Esportivo": -4900
        },
        image: "https://img.chrono24.com/images/uhren/49964118-3l4hlcmzaekiaqf7jp8a0adt-ExtraLarge.jpg",
        shortSpec: "Mostrador Grande Tapisserie • Calibre 4302 • Luneta Octogonal",
        description: "Com sua emblemática luneta octogonal fixada por oito parafusos hexagonais em ouro branco e mostrador 'Bleu Nuit, Nuage 50' com padrão Grande Tapisserie, redefiniu o luxo contemporâneo.",
        distributor: "Le Brassus Haute Horlogerie Brasil Ltda.",
        warranty: "5 Anos Garantia Internacional Audemars Piguet",
        specs: {
            "Movimento": "Automático Manufatura Calibre 4302",
            "Frequência": "28.800 vph (4 Hz)",
            "Reserva de Marcha": "70 horas",
            "Caixa": "41 mm em aço inoxidável com acabamento acetinado",
            "Estanqueidade": "50 metros"
        }
    },
    {
        id: "rolex-gmt-batman",
        name: "GMT-Master II 'Batman' Cerachrom",
        brand: "Rolex",
        reference: "Ref. 126710BLNR",
        category: "GMT & Aviação",
        basePrice: 132000.00,
        hasStraps: true,
        strapOptions: {
            "Aço Jubilee": 0,
            "Couro Aviador Azul": -2200,
            "Silicone FKM": -2800
        },
        image: "https://images.unsplash.com/photo-1620625515032-6ed0c1790c75?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Duplo Fuso Horário • Luneta Azul/Preta • Calibre 3285",
        description: "Projetado para navegadores intercontinentais, exibe dois fusos horários simultâneos com ponteiro 24h azul e luneta giratória bidirecional Cerachrom bicolor azul e preta.",
        distributor: "Boutique Geneve Brasil Ltda. — Distribuidora Oficial Autorizada (SP)",
        warranty: "5 Anos Garantia Internacional Rolex",
        specs: {
            "Movimento": "Perpetual mecânico de corda automática com função GMT",
            "Calibre": "Manufacture Rolex 3285",
            "Reserva de Marcha": "70 horas",
            "Caixa": "40 mm em aço Oystersteel",
            "Estanqueidade": "100 metros / 330 pés"
        }
    },
    {
        id: "tag-heuer-monaco-calibre11",
        name: "Monaco Gulf Special Edition",
        brand: "TAG Heuer",
        reference: "Ref. CAW211R.FC6401",
        category: "Cronógrafo",
        basePrice: 54200.00,
        hasStraps: true,
        strapOptions: {
            "Couro Racing Azul": 0,
            "Aço Inox": +1600,
            "Silicone Perfurado": -750
        },
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Caixa Quadrada 39mm • Calibre 11 • Coroa à Esquerda",
        description: "Primeiro cronógrafo automático quadrado resistente à água da história, imortalizado nas pistas de Le Mans. Apresenta o emblemático azul petróleo com faixas de corrida.",
        distributor: "LVMH Relojoaria & Joalheria Brasil Ltda.",
        warranty: "2 Anos + 3 Anos Extensão MyTAGHeuer",
        specs: {
            "Movimento": "Cronógrafo Automático Calibre 11",
            "Frequência": "28.800 alternâncias/hora (4 Hz)",
            "Caixa": "39 mm x 39 mm em aço escovado e polido",
            "Coroa": "Posição clássica às 9 horas",
            "Estanqueidade": "100 metros"
        }
    },
    {
        id: "tudor-pelagos-blue",
        name: "Pelagos Titanium Blue 500M",
        brand: "Tudor",
        reference: "Ref. M25600TB-0001",
        category: "Mergulho",
        basePrice: 31800.00,
        hasStraps: true,
        strapOptions: {
            "Aço/Titânio": 0,
            "Couro Hidrofóbico": -800,
            "Silicone Azul Incluso": -1100
        },
        image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Titânio Grau 2 • 500m • Válvula de Hélio • Calibre MT5612",
        description: "Um dos relógios de mergulho mecânicos mais completos do mundo, construído em titânio leve escovado, mostrador azul fosco de alta legibilidade e resistência extrema a 500 metros.",
        distributor: "Tudor Watch Oficial — Distribuição Autorizada Brasil",
        warranty: "5 Anos Garantia Transferível Tudor",
        specs: {
            "Movimento": "Calibre Manufatura MT5612 (COSC)",
            "Reserva de Marcha": "70 horas",
            "Caixa": "42 mm em titânio e aço com acabamento acetinado",
            "Estanqueidade": "500 metros / 1.640 pés"
        }
    },
    {
        id: "seiko-prospex-save-ocean",
        name: "Prospex 'Save The Ocean' Samurai",
        brand: "Seiko",
        reference: "Ref. SRPE33K1",
        category: "Mergulho",
        basePrice: 4650.00,
        hasStraps: true,
        strapOptions: {
            "Aço Inox": 0,
            "Couro Vintage": -180,
            "Silicone Sanfonado": -250
        },
        image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Calibre 4R35 • Bisel Cerâmica • Safira com Lupa",
        description: "Com caixa angular cortada como uma espada samurai e mostrador azul profundo texturizado inspirado nas arraias-manta oceânicas.",
        distributor: "Seiko Watch Corporation do Brasil (Distribuidor Oficial)",
        warranty: "3 Anos Garantia Nacional Seiko",
        specs: {
            "Movimento": "Automático com corda manual e hacking",
            "Calibre": "Seiko 4R35 (23 rubis)",
            "Reserva de Marcha": "41 horas",
            "Caixa": "43,8 mm em aço inoxidável",
            "Estanqueidade": "200 metros (Certificação ISO 6425 Diver's)"
        }
    },
    {
        id: "tissot-prx-powermatic-iceblue",
        name: "PRX Powermatic 80 Ice Blue",
        brand: "Tissot",
        reference: "Ref. T137.407.11.351.00",
        category: "Clássico",
        basePrice: 5890.00,
        hasStraps: true,
        strapOptions: {
            "Aço Integrado": 0,
            "Couro Azul Marinho": -290,
            "Silicone Texturizado": -340
        },
        image: "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Mostrador Azul Gelo Tapisserie • 80h Reserva • Espiral Nivachron",
        description: "Design integrado fiel ao modelo original de 1978, trazendo o cobiçado mostrador azul gelo em relevo quadriculado e o avançado calibre suíço Powermatic 80 antimagnético.",
        distributor: "Swatch Group Brasil — Divisão Tissot Le Locle",
        warranty: "2 Anos Garantia Internacional Tissot",
        specs: {
            "Movimento": "Automático Suíço Powermatic 80.111",
            "Espiral": "Nivachron™ resistente a campos magnéticos",
            "Reserva de Marcha": "Até 80 horas",
            "Caixa": "40 mm em aço inoxidável 316L",
            "Estanqueidade": "100 metros (10 bar)"
        }
    },
    {
        id: "iwc-portugieser-chronograph",
        name: "Portugieser Chronograph Blue",
        brand: "IWC Schaffhausen",
        reference: "Ref. IW371606",
        category: "Cronógrafo",
        basePrice: 64800.00,
        hasStraps: true,
        strapOptions: {
            "Couro Alligator": 0,
            "Aço Milanese": +2400,
            "Silicone Náutico": -1100
        },
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Calibre Manufatura 69355 • Roda de Colunas • Couro Alligator",
        description: "Elegância náutica atemporal com mostrador azul meia-noite, algarismos arábicos aplicados e escala de quartos de segundo no flange interno para medições precisas.",
        distributor: "Richemont Brasil Relojoaria Ltda.",
        warranty: "8 Anos Garantia Estendida My IWC",
        specs: {
            "Movimento": "Cronógrafo mecânico automático com roda de colunas",
            "Calibre": "IWC Manufatura 69355 (194 componentes)",
            "Reserva de Marcha": "46 horas",
            "Caixa": "41 mm em aço inoxidável",
            "Estanqueidade": "30 metros"
        }
    },
    {
        id: "zenith-chronomaster-sport",
        name: "Chronomaster Sport El Primero",
        brand: "Zenith",
        reference: "Ref. 03.3114.3600/51.M3100",
        category: "Cronógrafo",
        basePrice: 74500.00,
        hasStraps: true,
        strapOptions: {
            "Aço Polido": 0,
            "Couro Azul": -1300,
            "Silicone Cordura": -1600
        },
        image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Alta Frequência 36.000 vph • Décimos de Segundo • Bisel Cerâmica",
        description: "Equipado com a evolução mais recente do lendário calibre El Primero, capaz de medir e exibir 1/10 de segundo diretamente na luneta de cerâmica azul.",
        distributor: "LVMH Relojoaria — Divisão Zenith Le Locle",
        warranty: "5 Anos Garantia Internacional Zenith",
        specs: {
            "Movimento": "El Primero 3600 automático de alta frequência",
            "Frequência": "36.000 alternâncias/hora (5 Hz)",
            "Reserva de Marcha": "60 horas",
            "Caixa": "41 mm em aço inoxidável",
            "Estanqueidade": "100 metros"
        }
    },
    {
        id: "citizen-tsuyosa-cobalt",
        name: "Tsuyosa Automatic Cobalt Blue",
        brand: "Citizen",
        reference: "Ref. NJ0150-81L",
        category: "Clássico",
        basePrice: 3290.00,
        hasStraps: true,
        strapOptions: {
            "Aço President": 0,
            "Couro Lisa Azul": -150,
            "Silicone Macio": -210
        },
        image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Mostrador Azul Cobalto Sunburst • Safira • Bracelete President",
        description: "O 'Tsuyosa' traz um visual esportivo urbano refinado com mostrador azul cobalto escovado raio-de-sol, coroa embutida às 4h e cristal de safira.",
        distributor: "Citizen Watch do Brasil — Magnum Indústria",
        warranty: "2 Anos Garantia Oficial Citizen",
        specs: {
            "Movimento": "Mecânico Automático Miyota/Citizen 8210",
            "Reserva de Marcha": "40 horas",
            "Caixa": "40 mm em aço inoxidável",
            "Vidro": "Cristal de Safira plano",
            "Estanqueidade": "50 metros"
        }
    },
    {
        id: "jaeger-reverso-tribute-blue",
        name: "Reverso Tribute Duoface Blue",
        brand: "Jaeger-LeCoultre",
        reference: "Ref. Q3988482",
        category: "Luxo Suíço",
        basePrice: 92400.00,
        hasStraps: true,
        strapOptions: {
            "Couro Fagliano": 0,
            "Aço Elos Finos": +3800,
            "Silicone Clássico": -1500
        },
        image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Caixa Reversível Art Déco • Dois Fusos Horários • Corda Manual",
        description: "Nascido em 1931 para jogadores de polo, apresenta caixa giratória Art Déco com mostrador frontal azul laqueado intenso e segundo mostrador prateado no verso.",
        distributor: "Richemont Haute Horlogerie — Vale de Joux Importação",
        warranty: "8 Anos Programa Jaeger-LeCoultre Care",
        specs: {
            "Movimento": "Mecânico de corda manual",
            "Calibre": "Jaeger-LeCoultre 854A/2",
            "Dimensões da Caixa": "47 mm x 28,3 mm (Espessura 10,3 mm)",
            "Funções": "Horas, minutos, pequenos segundos e segundo fuso 24h",
            "Estanqueidade": "30 metros"
        }
    },
    {
        id: "orient-bambino-open-heart",
        name: "Bambino Open Heart Navy",
        brand: "Orient",
        reference: "Ref. RA-AG0005L10B",
        category: "Clássico",
        basePrice: 2190.00,
        hasStraps: true,
        strapOptions: {
            "Couro Legítimo": 0,
            "Aço Malha Mesh": +180,
            "Silicone Liso": -120
        },
        image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Abertura Open Heart às 9h • Vidro Abobadado • Calibre F6T22",
        description: "Um clássico da relojoaria acessível que permite admirar o balanço mecânico em pleno funcionamento através da janela aberta no mostrador azul meia-noite.",
        distributor: "Orient Relógios da Amazônia Ltda. (Zona Franca de Manaus)",
        warranty: "1 Ano Garantia Oficial Orient Brasil",
        specs: {
            "Movimento": "Automático In-House com corda manual",
            "Calibre": "Orient F6T22 (22 rubis)",
            "Reserva de Marcha": "40 horas",
            "Caixa": "40,5 mm em aço inoxidável",
            "Estanqueidade": "30 metros"
        }
    },
    {
        id: "breitling-navitimer-b01",
        name: "Navitimer B01 Chronograph 43",
        brand: "Breitling",
        reference: "Ref. AB0138241C1P1",
        category: "GMT & Aviação",
        basePrice: 68900.00,
        hasStraps: true,
        strapOptions: {
            "Couro Alligator": 0,
            "Aço 7 Fileiras": +2900,
            "Silicone Aviação": -900
        },
        image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Régua de Cálculo de Aviação • Calibre B01 • Certificação COSC",
        description: "O lendário relógio dos pilotos desde 1952. Conta com régua de cálculo circular para navegação aérea, mostrador azul claro com submostradores pretos e calibre manufatura B01.",
        distributor: "Breitling Boutique & Distribuidora Oficial América do Sul",
        warranty: "5 Anos Garantia Internacional Breitling",
        specs: {
            "Movimento": "Cronógrafo automático manufatura",
            "Calibre": "Breitling 01 (47 rubis)",
            "Reserva de Marcha": "Aprox. 70 horas",
            "Caixa": "43 mm em aço inoxidável",
            "Estanqueidade": "30 metros"
        }
    },
    {
        id: "longines-hydroconquest-blue",
        name: "HydroConquest Ceramic Blue",
        brand: "Longines",
        reference: "Ref. L3.781.4.96.6",
        category: "Mergulho",
        basePrice: 13800.00,
        hasStraps: true,
        strapOptions: {
            "Aço Inox": 0,
            "Couro Impermeável": -450,
            "Silicone Azul": -600
        },
        image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Espiral em Silício • 300m • Cerâmica Azul • Calibre L888",
        description: "Combinando a herança suíça da Longines com tecnologia de mergulho moderna, apresenta luneta em cerâmica azul resistente a arranhões e movimento exclusivo com espiral de silício.",
        distributor: "Swatch Group Brasil — Divisão Longines Saint-Imier",
        warranty: "5 Anos Garantia Internacional Longines",
        specs: {
            "Movimento": "Automático exclusivo Longines L888",
            "Frequência": "25.200 alternâncias/hora",
            "Reserva de Marcha": "72 horas",
            "Caixa": "41 mm em aço inoxidável",
            "Estanqueidade": "300 metros"
        }
    },
    {
        id: "nomos-orion-midnight",
        name: "Orion Midnight Blue Bauhaus",
        brand: "NOMOS Glashütte",
        reference: "Ref. 384",
        category: "Clássico",
        basePrice: 18400.00,
        hasStraps: true,
        strapOptions: {
            "Couro Cordovan": 0,
            "Aço Mesh Alemão": +850,
            "Silicone Minimal": -400
        },
        image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Design Bauhaus Alemão • Calibre Alpha Manual • Ultrafino 8,9mm",
        description: "Produzido em Glashütte, na Alemanha, este relógio minimalista de corda manual destaca-se pelos índices dourados sobre mostrador azul meia-noite.",
        distributor: "Deutsche Uhrenkunst Importação Ltda.",
        warranty: "2 Anos Garantia Internacional NOMOS Glashütte",
        specs: {
            "Movimento": "Mecânico de corda manual In-House",
            "Calibre": "NOMOS Alpha (17 rubis)",
            "Reserva de Marcha": "43 horas",
            "Caixa": "38 mm em aço tripartido (Espessura 8,9 mm)",
            "Origem": "Glashütte, Saxônia — Alemanha"
        }
    },
    // ARTIGOS DE RELOJOARIA (SEM SELETOR DE PULSEIRA)
    {
        id: "winder-wolf-axis-quad",
        name: "Watch Winder Axis 4 Relógios Azul",
        brand: "WOLF 1834",
        reference: "Ref. 469416-AZ",
        category: "Artigos",
        basePrice: 14900.00,
        hasStraps: false,
        image: "https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Enrolador Automático • TPD Programável • Revestimento Azul Marinho",
        description: "Mantém até 4 relógios automáticos perfeitamente lubrificados e na hora certa. Conta com contagem patenteada de rotações por dia (TPD de 300 a 1.200) e retorno automático à posição 12h.",
        distributor: "WOLF Luxury Accessories Brasil",
        warranty: "2 Anos Garantia Internacional WOLF",
        specs: {
            "Capacidade": "4 Módulos rotativos independentes + gaveta para 6 peças",
            "Programação": "300 a 1.200 TPD (Voltas por Dia) com atraso de início",
            "Direção": "Horário, Anti-horário ou Bidirecional",
            "Acabamento": "Couro vegano azul marinho texturizado e vidro temperado",
            "Alimentação": "Fonte bivolt 110/220V ou baterias D-Cell"
        }
    },
    {
        id: "kit-relojoeiro-bergeon",
        name: "Maleta Profissional Relojoeiro Suíço",
        brand: "Bergeon",
        reference: "Ref. 7812-SYS",
        category: "Artigos",
        basePrice: 6450.00,
        hasStraps: false,
        image: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=900&q=80",
        shortSpec: "18 Ferramentas Suíças • Chave Caixa Jaxa • Pinças Antimagnéticas",
        description: "Conjunto técnico fabricado na Suíça para ajuste de pulseiras, abertura de fundos rosqueados, troca de pinos de mola e inspeção com lupa acromática 10x.",
        distributor: "Fornituras Suíças & Ferramentas Técnicas S.A.",
        warranty: "Garantia Vitalícia contra Defeitos de Fabricação",
        specs: {
            "Origem": "La Chaux-de-Fonds, Suíça",
            "Chaves de Fenda": "Jogo de 5 chaves ergonômicas em aço inoxidável (0,80 a 2,00 mm)",
            "Ferramenta Spring-Bar": "Bergeon 6767-F ponta fina para encaixes estreitos",
            "Abridor de Caixa": "Chave ajustável Jaxa com 4 jogos de pontas",
            "Lupa": "Lupa de relojoeiro 10x com orifício de ventilação"
        }
    },
    {
        id: "estojo-viagem-watch-roll",
        name: "Watch Roll Artesanal Safira (3 Lugares)",
        brand: "Cronos Atelier",
        reference: "Ref. CR-ROLL-03",
        category: "Artigos",
        basePrice: 1890.00,
        hasStraps: false,
        image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=80",
        shortSpec: "Couro Taurillon Azul • Camurça Interna • Almofadas Compressíveis",
        description: "Estojo cilíndrico estruturado para transporte seguro em cofres ou viagens internacionais. Possui divisórias rígidas que impedem o contato entre as caixas dos relógios.",
        distributor: "Cronos Horlogerie Atelier Próprio (São Paulo / SP)",
        warranty: "3 Anos Garantia de Costura e Estrutura",
        specs: {
            "Capacidade": "Até 3 relógios de até 46 mm de diâmetro",
            "Material Externo": "Couro bovino francês Taurillon azul profundo",
            "Revestimento Interno": "Micro-camurça anti-risco azul celeste",
            "Dimensões": "22 cm comprimento x 9,5 cm diâmetro"
        }
    }
];

// Estado da Aplicação
let cart = [];
let activeCategory = "todos";
let activeBrand = "todas";
let searchQuery = "";
// Guarda a pulseira selecionada por produto (padrão: primeira opção)
const selectedStraps = {};

catalog.forEach(item => {
    if (item.hasStraps) {
        selectedStraps[item.id] = Object.keys(item.strapOptions)[0];
    }
});

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
    populateBrandFilter();
    renderCatalog();
    setupEventListeners();
    handleHashRouting();
    startLiveClock();
});

// Relógio Analógico Vivo no Banner Hero
function startLiveClock() {
    function updateHands() {
        const now = new Date();
        const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
        const minutes = now.getMinutes() + seconds / 60;
        const hours = (now.getHours() % 12) + minutes / 60;

        const secDeg = seconds * 6;
        const minDeg = minutes * 6;
        const hourDeg = hours * 30;

        const secEl = document.getElementById("secHand");
        const minEl = document.getElementById("minHand");
        const hourEl = document.getElementById("hourHand");

        if (secEl && minEl && hourEl) {
            secEl.style.transform = `rotate(${secDeg}deg)`;
            minEl.style.transform = `rotate(${minDeg}deg)`;
            hourEl.style.transform = `rotate(${hourDeg}deg)`;
        }
        requestAnimationFrame(updateHands);
    }
    requestAnimationFrame(updateHands);
}

// Preenche o dropdown de marcas dinamicamente
function populateBrandFilter() {
    const brandSelect = document.getElementById("brandFilter");
    const brands = [...new Set(catalog.map(item => item.brand))].sort();
    brands.forEach(brand => {
        const option = document.createElement("option");
        option.value = brand;
        option.textContent = brand;
        brandSelect.appendChild(option);
    });
}

// Configura eventos de filtro, busca e barra de rolagem
function setupEventListeners() {
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            activeCategory = e.target.dataset.category;
            renderCatalog();
        });
    });

    document.getElementById("brandFilter").addEventListener("change", (e) => {
        activeBrand = e.target.value;
        renderCatalog();
    });

    document.getElementById("searchInput").addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase();
        if (!document.getElementById("productDetailView").classList.contains("hidden")) {
            navigateToHome();
        }
        renderCatalog();
    });

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        document.getElementById("scrollProgress").style.width = `${progress}%`;
    });

    window.addEventListener("hashchange", handleHashRouting);
}

function filterByCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.category === cat);
    });
    renderCatalog();
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
}

// Calcula o preço final baseado na pulseira escolhida
function getFinalPrice(item) {
    if (!item.hasStraps) return item.basePrice;
    const chosenStrap = selectedStraps[item.id];
    const delta = item.strapOptions[chosenStrap] || 0;
    return item.basePrice + delta;
}

// Seleciona pulseira diretamente no card da vitrine
function selectCardStrap(productId, strapName) {
    selectedStraps[productId] = strapName;
    const item = catalog.find(p => p.id === productId);
    const priceEl = document.getElementById(`price-${productId}`);
    if (priceEl && item) {
        priceEl.textContent = formatCurrency(getFinalPrice(item));
    }

    const pillsContainer = document.getElementById(`pills-${productId}`);
    if (pillsContainer) {
        pillsContainer.querySelectorAll(".strap-pill").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.strap === strapName);
        });
    }
}

// Renderiza a vitrine filtrada
function renderCatalog() {
    const grid = document.getElementById("productsGrid");
    const filtered = catalog.filter(item => {
        const matchCat = activeCategory === "todos" || item.category === activeCategory;
        const matchBrand = activeBrand === "todas" || item.brand === activeBrand;
        const matchSearch =
            item.name.toLowerCase().includes(searchQuery) ||
            item.brand.toLowerCase().includes(searchQuery) ||
            item.shortSpec.toLowerCase().includes(searchQuery) ||
            item.reference.toLowerCase().includes(searchQuery);
        return matchCat && matchBrand && matchSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:40px; color:var(--text-muted);">Nenhuma peça encontrada com os filtros selecionados.</p>`;
        return;
    }

    grid.innerHTML = filtered.map((item, idx) => {
        const currentPrice = getFinalPrice(item);
        const strapSelectorHTML = item.hasStraps
            ? `
                <div class="card-strap-selector">
                    <label>Escolha a Pulseira:</label>
                    <div class="strap-pills" id="pills-${item.id}">
                        ${Object.keys(item.strapOptions).map(strap => {
                            const shortLabel = strap.split(" ")[0]; // Exibe "Aço", "Couro" ou "Silicone"
                            const isActive = selectedStraps[item.id] === strap ? "active" : "";
                            return `<button type="button" class="strap-pill ${isActive}" data-strap="${strap}" onclick="selectCardStrap('${item.id}', '${strap}')">${shortLabel}</button>`;
                        }).join("")}
                    </div>
                </div>
            `
            : `<div class="card-strap-selector"><label>Acessório Técnico Oficial</label></div>`;

        return `
            <article class="product-card" style="animation-delay: ${Math.min(idx * 0.04, 0.4)}s">
                <div class="card-image-wrap" onclick="openProductPage('${item.id}')">
                    <span class="card-badge">${item.category}</span>
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="card-body">
                    <span class="card-brand">${item.brand}</span>
                    <h3 class="card-title" onclick="openProductPage('${item.id}')">${item.name}</h3>
                    <p class="card-meta">${item.shortSpec}</p>
                    ${strapSelectorHTML}
                    <div class="card-footer">
                        <span class="price" id="price-${item.id}">${formatCurrency(currentPrice)}</span>
                        <div class="card-actions">
                            <button class="btn-outline btn-sm" onclick="openProductPage('${item.id}')">Detalhes</button>
                            <button class="btn-primary btn-sm" onclick="addToCart('${item.id}')">+ Sacola</button>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

// Roteamento para Página Individual de cada Relógio
function openProductPage(productId) {
    window.location.hash = `produto/${productId}`;
}

function navigateToHome(event) {
    if (event) event.preventDefault();
    history.pushState("", document.title, window.location.pathname + window.location.search);
    document.getElementById("productDetailView").classList.add("hidden");
    document.getElementById("homeView").classList.remove("hidden");
    renderCatalog();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleHashRouting() {
    const hash = window.location.hash;
    if (hash.startsWith("#produto/")) {
        const id = hash.replace("#produto/", "");
        renderProductDetail(id);
    } else {
        document.getElementById("productDetailView").classList.add("hidden");
        document.getElementById("homeView").classList.remove("hidden");
    }
}

// Altera pulseira dentro da página individual do relógio
function selectDetailStrap(productId, strapName) {
    selectedStraps[productId] = strapName;
    const product = catalog.find(p => p.id === productId);
    if (!product) return;

    const finalPrice = getFinalPrice(product);
    document.getElementById("detailPriceValue").textContent = formatCurrency(finalPrice);
    document.getElementById("detailInstallments").textContent = `Ou em até 12x de ${formatCurrency(finalPrice / 12)} sem juros no cartão`;

    document.querySelectorAll(".detail-strap-card").forEach(card => {
        card.classList.toggle("active", card.dataset.strap === strapName);
    });
}

// Renderiza a página exclusiva do produto com especificações, pulseiras e distribuidora
function renderProductDetail(productId) {
    const product = catalog.find(p => p.id === productId);
    if (!product) {
        navigateToHome();
        return;
    }

    document.getElementById("homeView").classList.add("hidden");
    const detailView = document.getElementById("productDetailView");
    detailView.classList.remove("hidden");

    document.getElementById("breadcrumbCategory").textContent = `/ ${product.category}`;
    document.getElementById("breadcrumbTitle").textContent = `/ ${product.brand} ${product.name}`;

    const finalPrice = getFinalPrice(product);

    const strapSectionHTML = product.hasStraps
        ? `
            <div class="detail-strap-box">
                <h4>Selecione o Acabamento da Pulseira (Aço, Couro ou Silicone):</h4>
                <div class="detail-strap-options">
                    ${Object.entries(product.strapOptions).map(([strapName, delta]) => {
                        const isActive = selectedStraps[product.id] === strapName ? "active" : "";
                        const deltaText = delta === 0
                            ? "Configuração Padrão"
                            : (delta > 0 ? `+ ${formatCurrency(delta)}` : `- ${formatCurrency(Math.abs(delta))}`);
                        return `
                            <button type="button" class="detail-strap-card ${isActive}" data-strap="${strapName}" onclick="selectDetailStrap('${product.id}', '${strapName}')">
                                <strong>${strapName}</strong>
                                <span>${deltaText}</span>
                            </button>
                        `;
                    }).join("")}
                </div>
            </div>
        `
        : "";

    const specsRows = Object.entries(product.specs)
        .map(([key, value]) => `<tr><td>${key}</td><td>${value}</td></tr>`)
        .join("");

    document.getElementById("productDetailContent").innerHTML = `
        <div class="detail-grid">
            <div class="detail-gallery">
                <img src="${product.image}" alt="${product.name}" class="detail-main-img">
                
                <div class="distributor-box">
                    <strong>Distribuidora & Procedência Oficial:</strong>
                    <span>${product.distributor}</span>
                </div>

                <div class="distributor-box">
                    <strong>Garantia & Certificação:</strong>
                    <span>${product.warranty}</span>
                </div>
            </div>

            <div class="detail-info">
                <span class="card-brand">${product.brand} • ${product.category}</span>
                <h1>${product.name}</h1>
                <p class="detail-ref">Código de Referência: <strong>${product.reference}</strong> • Envio segurado Cronos</p>

                <div class="detail-price" id="detailPriceValue">${formatCurrency(finalPrice)}</div>
                <p class="installments" id="detailInstallments">Ou em até 12x de ${formatCurrency(finalPrice / 12)} sem juros no cartão</p>

                ${strapSectionHTML}

                <p class="detail-desc">${product.description}</p>

                <div class="detail-cta">
                    <button class="btn-primary" onclick="addToCart('${product.id}'); toggleCart();">
                        Adquirir Peça Agora
                    </button>
                    <button class="btn-outline" onclick="addToCart('${product.id}')">
                        Adicionar à Sacola
                    </button>
                </div>

                <h3 class="specs-title">Ficha Técnica & Especificações</h3>
                <table class="specs-table">
                    <tbody>
                        ${specsRows}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Notificação Toast Animada
function showToast(message) {
    const toast = document.getElementById("toastNotification");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

// Funções do Carrinho (Diferencia o mesmo relógio se tiver pulseiras diferentes)
function addToCart(productId) {
    const item = catalog.find(p => p.id === productId);
    if (!item) return;

    const chosenStrap = item.hasStraps ? selectedStraps[productId] : "Padrão de Fábrica";
    const unitPrice = getFinalPrice(item);
    const cartKey = `${productId}__${chosenStrap}`;

    const existing = cart.find(c => c.cartKey === cartKey);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            cartKey,
            id: item.id,
            brand: item.brand,
            name: item.name,
            image: item.image,
            strap: chosenStrap,
            hasStraps: item.hasStraps,
            price: unitPrice,
            qty: 1
        });
    }

    updateCartUI();
    const badge = document.getElementById("cartCount");
    badge.classList.add("bump");
    setTimeout(() => badge.classList.remove("bump"), 300);

    showToast(`${item.brand} ${item.name} adicionado à sacola!`);
}

function removeFromCart(cartKey) {
    cart = cart.filter(item => item.cartKey !== cartKey);
    updateCartUI();
}

function updateCartUI() {
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

    document.getElementById("cartCount").textContent = count;
    document.getElementById("cartTotalValue").textContent = formatCurrency(total);

    const cartContainer = document.getElementById("cartItems");
    if (cart.length === 0) {
        cartContainer.innerHTML = `<p style="color:var(--text-muted); text-align:center; margin-top:40px;">Sua sacola Cronos está vazia.</p>`;
        return;
    }

    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.brand} ${item.name}</h4>
                ${item.hasStraps ? `<span class="cart-strap-tag">Pulseira: ${item.strap}</span><br>` : ""}
                <small style="color:var(--accent-cyan); font-weight:600;">${item.qty}x ${formatCurrency(item.price)}</small>
            </div>
            <button onclick="removeFromCart('${item.cartKey}')" style="background:none; border:none; color:#f87171; cursor:pointer; font-size:0.82rem;">Remover</button>
        </div>
    `).join("");
}

function toggleCart() {
    document.getElementById("cartDrawer").classList.toggle("open");
    document.getElementById("overlay").classList.toggle("active");
}

function checkout() {
    if (cart.length === 0) {
        showToast("Adicione ao menos uma peça à sacola antes de finalizar.");
        return;
    }
    alert("Pedido registrado com sucesso na Cronos Horlogerie! Nosso Concierge entrará em contato para confirmar o transporte blindado com seguro.");
    cart = [];
    updateCartUI();
    toggleCart();
}

function formatCurrency(value) {
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}