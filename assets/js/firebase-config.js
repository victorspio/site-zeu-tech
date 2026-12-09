// Configuração do Firebase — Zeu Tech
// Substitua os valores abaixo pelas credenciais do seu projeto no Firebase Console:
// https://console.firebase.google.com/ -> Configurações do projeto -> Seus aplicativos (Web)
export const firebaseConfig = {
    apiKey: "AIzaSyD_E7pm6JzOkTgTMsgakgvIhbB0cRf08oM",
    authDomain: "site-zeu-tech.firebaseapp.com",
    projectId: "site-zeu-tech",
    storageBucket: "site-zeu-tech.firebasestorage.app",
    messagingSenderId: "28445235840",
    appId: "1:28445235840:web:9d701ec15111f3c7d0e465"
};

export function isFirebaseConfigured() {
    return (
        firebaseConfig.apiKey &&
        !firebaseConfig.apiKey.startsWith("SUA_") &&
        firebaseConfig.projectId &&
        !firebaseConfig.projectId.startsWith("SEU_")
    );
}

// Valores padrão (usados como fallback caso o Firebase ainda não esteja configurado)
export const DEFAULT_PRICING_DATA = {
    banners: [],
    cards: [
        {
            id: "kit_cameras",
            badge: "CFTV Completo",
            title: "Kit Residencial 4 Câmeras",
            description: "4 câmeras HD/Full HD, DVR 4 canais, HD para gravação, fonte, cabeamento e instalação completa.",
            priceLabel: "Instalado a partir de",
            price: 1490,
            icon: "cctv",
            featured: true,
            featuredLabel: "Mais Procurado",
            ctaText: "Personalizar no Simulador",
            simService: "cameras"
        },
        {
            id: "cerca",
            badge: "Perímetro",
            title: "Cerca Elétrica + Central",
            description: "Central de choque com controle, sirene, bateria, hastes, fio inox e placas de advertência.",
            priceLabel: "A partir de",
            price: 650,
            icon: "zap",
            featured: false,
            ctaText: "Simular Metragem",
            simService: "cerca"
        },
        {
            id: "interfone",
            badge: "Acesso",
            title: "Interfone / Vídeo Porteiro",
            description: "Instalação de porteiro eletrônico ou vídeo porteiro com integração à fechadura elétrica.",
            priceLabel: "Instalação a partir de",
            price: 280,
            icon: "door-open",
            featured: false,
            ctaText: "Simular Instalação",
            simService: "interfone"
        },
        {
            id: "redes",
            badge: "Conectividade",
            title: "Configuração de Rede e Wi-Fi Mesh",
            description: "Otimização de sinal Wi-Fi, instalação de roteadores Mesh, passagem de cabo de rede e configuração segura para residências e escritórios.",
            priceLabel: "A partir de",
            price: 180,
            icon: "wifi",
            featured: false,
            ctaText: "Simular Pontos de Rede",
            simService: "redes"
        }
    ],
    simConfig: {
        cameras: {
            name: "Câmeras CFTV",
            label: "2. Quantidade de Câmeras:",
            unitSingular: "câmera",
            unitPlural: "câmeras",
            min: 1,
            max: 16,
            defaultVal: 4,
            kitBase: 550,
            kitPerUnit: 235,
            maoBase: 150,
            maoPerUnit: 95
        },
        cerca: {
            name: "Cerca Elétrica",
            label: "2. Metragem aproximada do muro:",
            unitSingular: "metro",
            unitPlural: "metros",
            min: 10,
            max: 150,
            defaultVal: 30,
            kitBase: 410,
            kitPerUnit: 8,
            maoBase: 220,
            maoPerUnit: 5
        },
        alarme: {
            name: "Alarme Monitorado",
            label: "2. Quantidade de Sensores:",
            unitSingular: "sensor",
            unitPlural: "sensores",
            min: 1,
            max: 12,
            defaultVal: 4,
            kitBase: 480,
            kitPerUnit: 95,
            maoBase: 180,
            maoPerUnit: 45
        },
        interfone: {
            name: "Interfone / Vídeo Porteiro",
            label: "2. Quantidade de Pontos Internos:",
            unitSingular: "ponto",
            unitPlural: "pontos",
            min: 1,
            max: 6,
            defaultVal: 1,
            kitBase: 420,
            kitPerUnit: 180,
            maoBase: 200,
            maoPerUnit: 80
        },
        redes: {
            name: "Redes e Wi-Fi Mesh",
            label: "2. Pontos de Rede / Roteadores:",
            unitSingular: "ponto",
            unitPlural: "pontos",
            min: 1,
            max: 10,
            defaultVal: 2,
            kitBase: 120,
            kitPerUnit: 240,
            maoBase: 100,
            maoPerUnit: 80
        }
    },
    products: [
        {
            id: 1,
            name: "Câmera Intelbras Full Color VHD",
            category: "cameras",
            simService: "cameras",
            badge: "Visão Noturna Colorida",
            icon: "cctv",
            specs: ["Resolução Full HD 1080p", "Imagens coloridas mesmo no escuro", "Proteção IP67 contra chuva e sol"]
        },
        {
            id: 2,
            name: "DVR Intelbras MHDX Multi HD",
            category: "cameras",
            simService: "cameras",
            badge: "Gravador Inteligente",
            icon: "hard-drive",
            specs: ["Compatível com 5 tecnologias", "Detecção inteligente de pessoas/veículos", "Acesso rápido via app Intelbras iSIC Lite"]
        },
        {
            id: 3,
            name: "Central de Choque Intelbras ELC",
            category: "perimetro",
            simService: "cerca",
            badge: "Alta Voltagem Segura",
            icon: "zap",
            specs: ["Tensão de saída ajustável até 18.000V", "Monitoramento de corte e aterramento", "Acionamento por controle e aplicativo"]
        },
        {
            id: 4,
            name: "Vídeo Porteiro Allo wT7 Wi-Fi",
            category: "interfonia",
            simService: "interfone",
            badge: "Atendimento no Celular",
            icon: "door-open",
            specs: ["Tela touch 7\" + acesso pelo app", "Abertura de fechadura remota", "Gravação de fotos e vídeos de visitantes"]
        },
        {
            id: 5,
            name: "Central de Alarme AMT 4010 Smart",
            category: "alarme",
            simService: "alarme",
            badge: "Proteção 24h",
            icon: "siren",
            specs: ["Conexão via Ethernet, Wi-Fi ou Chip", "Suporte a sensores com e sem fio", "Notificações instantâneas no celular"]
        },
        {
            id: 6,
            name: "Roteador Wi-Fi Mesh Intelbras Twibi",
            category: "redes",
            simService: "redes",
            badge: "Sinal em Toda Casa",
            icon: "wifi",
            specs: ["Cobertura ampliada sem quedas", "Dual Band (2.4 GHz e 5 GHz)", "Ideal para casas grandes e escritórios"]
        }
    ]
};
