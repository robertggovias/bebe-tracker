import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './supabaseClient';
import {
  Milk,
  Utensils,
  Baby,
  Bell,
  BellOff,
  CheckCircle2,
  Clock,
  Trash2,
  Info,
  ShieldCheck,
  Droplets,
  Scale,
  TrendingUp,
  Flame,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Plus,
  Calculator,
  BookOpen,
  X,
} from 'lucide-react';

// ==========================================
// CATÁLOGO DE INGREDIENTES INDIVIDUALES CON EMOJIS Y NUTRIENTES
// ==========================================
const FORMATOS_PLATO = [
  { id: 'sopa', emoji: '🍲', label: 'Sopa / Crema' },
  { id: 'pure', emoji: '🥔', label: 'Puré' },
  { id: 'plato', emoji: '🍽️', label: 'Picado / Plato' },
  { id: 'compota', emoji: '🍏', label: 'Compota' },
];

const GRUPOS_INGREDIENTES = [
  {
    id: 'proteinas',
    titulo: '🥩 Proteínas (Hierro y Zinc)',
    items: [
      { id: 'pollo', emoji: '🍗', nombre: 'Pollo', kcalPorG: 0.95, tipoCalc: 'peso', esProteina: true, nutrientes: ['Proteína', 'Zinc', 'Vit. B6'] },
      { id: 'carne', emoji: '🥩', nombre: 'Carne', kcalPorG: 1.10, tipoCalc: 'peso', esProteina: true, nutrientes: ['Proteína', 'Hierro', 'Vit. B12'] },
      { id: 'higado', emoji: '🫀', nombre: 'Hígado de pollo', kcalPorG: 1.15, tipoCalc: 'peso', esProteina: true, nutrientes: ['Proteína', 'Hierro+', 'Vit. A'] },
      { id: 'huevo', emoji: '🥚', nombre: 'Huevo cocido', kcalPorG: 1.40, tipoCalc: 'peso', esProteina: false, nutrientes: ['Proteína', 'Colina', 'Vit. D'] },
      { id: 'pescado', emoji: '🐟', nombre: 'Pescado suave', kcalPorG: 0.95, tipoCalc: 'peso', esProteina: true, nutrientes: ['Proteína', 'Omega 3', 'Vit. D'] },
    ],
  },
  {
    id: 'verduras',
    titulo: '🥕 Verduras y Tubérculos',
    items: [
      { id: 'auyama', emoji: '🎃', nombre: 'Auyama', kcalPorG: 0.45, tipoCalc: 'peso', esProteina: false, nutrientes: ['Vit. A', 'Fibra'] },
      { id: 'zanahoria', emoji: '🥕', nombre: 'Zanahoria', kcalPorG: 0.45, tipoCalc: 'peso', esProteina: false, nutrientes: ['Vit. A', 'Fibra'] },
      { id: 'papa', emoji: '🥔', nombre: 'Papa', kcalPorG: 0.80, tipoCalc: 'peso', esProteina: false, nutrientes: ['Energía', 'Potasio', 'Vit. C'] },
      { id: 'batata', emoji: '🍠', nombre: 'Batata dulce', kcalPorG: 0.85, tipoCalc: 'peso', esProteina: false, nutrientes: ['Vit. A', 'Energía', 'Fibra'] },
      { id: 'brocoli', emoji: '🥦', nombre: 'Brócoli', kcalPorG: 0.40, tipoCalc: 'peso', esProteina: false, nutrientes: ['Vit. C', 'Calcio', 'Hierro'] },
      { id: 'calabacin', emoji: '🥒', nombre: 'Calabacín / Chuchu', kcalPorG: 0.30, tipoCalc: 'peso', esProteina: false, nutrientes: ['Fibra', 'Hidratación'] },
      { id: 'espinaca', emoji: '🥬', nombre: 'Espinaca / Acelga', kcalPorG: 0.35, tipoCalc: 'peso', esProteina: false, nutrientes: ['Hierro', 'Folato', 'Vit. K'] },
      { id: 'tomate', emoji: '🍅', nombre: 'Tomate', kcalPorG: 0.25, tipoCalc: 'peso', esProteina: false, nutrientes: ['Vit. C', 'Antioxidantes'] },
      { id: 'remolacha', emoji: '🟣', nombre: 'Remolacha', kcalPorG: 0.45, tipoCalc: 'peso', esProteina: false, nutrientes: ['Folato', 'Hierro', 'Fibra'] },
    ],
  },
  {
    id: 'cereales',
    titulo: '🍚 Cereales y Granos',
    items: [
      { id: 'arroz', emoji: '🍚', nombre: 'Arroz', kcalPorG: 1.20, tipoCalc: 'peso', esProteina: false, nutrientes: ['Energía'] },
      { id: 'maiz', emoji: '🌽', nombre: 'Maíz / Crema', kcalPorG: 0.90, tipoCalc: 'peso', esProteina: false, nutrientes: ['Energía', 'Fibra'] },
      { id: 'espagueti', emoji: '🍝', nombre: 'Espagueti / Pasta', kcalPorG: 1.25, tipoCalc: 'peso', esProteina: false, nutrientes: ['Energía'] },
      { id: 'avena', emoji: '🥣', nombre: 'Avena / Cereal', kcalPorG: 1.00, tipoCalc: 'peso', esProteina: false, nutrientes: ['Energía', 'Fibra', 'Hierro'] },
      { id: 'caraota_negra', emoji: '🫘', nombre: 'Caraota negra', kcalPorG: 1.05, tipoCalc: 'peso', esProteina: false, nutrientes: ['Hierro', 'Fibra'] },
      { id: 'caraota_roja', emoji: '🔴', nombre: 'Caraota roja', kcalPorG: 1.05, tipoCalc: 'peso', esProteina: false, nutrientes: ['Hierro', 'Fibra'] },
      { id: 'lentejas', emoji: '🟤', nombre: 'Lentejas', kcalPorG: 1.05, tipoCalc: 'peso', esProteina: false, nutrientes: ['Hierro', 'Fibra', 'Zinc'] },
    ],
  },
  {
    id: 'frutas',
    titulo: '🍎 Frutas y Extras',
    items: [
      { id: 'manzana', emoji: '🍎', nombre: 'Manzana', kcalPorG: 0.60, tipoCalc: 'peso', esProteina: false, nutrientes: ['Fibra', 'Vit. C'] },
      { id: 'pera', emoji: '🍐', nombre: 'Pera', kcalPorG: 0.60, tipoCalc: 'peso', esProteina: false, nutrientes: ['Fibra', 'Potasio'] },
      { id: 'banana', emoji: '🍌', nombre: 'Banana', kcalPorG: 0.90, tipoCalc: 'peso', esProteina: false, nutrientes: ['Potasio', 'Energía'] },
      { id: 'aguacate', emoji: '🥑', nombre: 'Aguacate', kcalPorG: 1.50, tipoCalc: 'peso', esProteina: false, nutrientes: ['Grasa buena', 'Vit. E'] },
      { id: 'papaya', emoji: '🍈', nombre: 'Papaya / Lechosa', kcalPorG: 0.45, tipoCalc: 'peso', esProteina: false, nutrientes: ['Vit. C', 'Digestión'] },
      { id: 'galleta', emoji: '🍪', nombre: 'Galleta María', kcalPorG: 0, kcalBonus: 25, tipoCalc: 'bonus', esProteina: false, nutrientes: ['Energía'] },
    ],
  },
  {
    id: 'complementos',
    titulo: '🫒 Complementos (Suman energía)',
    items: [
      { id: 'aceite', emoji: '🫒', nombre: 'Aceite nuevo', kcalPorG: 0, kcalBonus: 40, tipoCalc: 'bonus', esProteina: false, nutrientes: ['Grasa buena', 'Vit. E'] },
      { id: 'formula', emoji: '🍼', nombre: '+2 cdas fórmula', kcalPorG: 0, kcalBonus: 45, tipoCalc: 'bonus', esProteina: false, nutrientes: ['Calcio', 'Vit. D', 'Energía'] },
    ],
  },
];

const TODOS_INGREDIENTES = GRUPOS_INGREDIENTES.flatMap((g) => g.items);

const CATEGORIAS_META = {
  'Con Proteína (Carne/Pollo)': { emoji: '🍖', corta: 'Proteína' },
  'Sopas, Cremas y Purés': { emoji: '🥣', corta: 'Sopas y Purés' },
  'Compotas y Extras': { emoji: '🍏', corta: 'Compotas' },
};

// Detecta si un texto ya comienza con emoji; si no, asigna uno intuitivo
const tieneEmojiAlInicio = (str = '') => /^\p{Extended_Pictographic}/u.test(str.trim());

const obtenerEmojiAlimento = (texto = '', tipo = 'comida') => {
  if (tieneEmojiAlInicio(texto)) return '';
  const t = texto.toLowerCase();
  if (tipo === 'leche' || t === 'leche') return '🍼 ';
  if (tipo === 'agua' || t === 'agua') return '💧 ';
  if (tipo === 'panal' || t.includes('pañal')) return '🧷 ';
  if (t.includes('hígado')) return '🫀 ';
  if (t.includes('pollo')) return '🍗 ';
  if (t.includes('carne')) return '🥩 ';
  if (t.includes('pescado')) return '🐟 ';
  if (t.includes('huevo')) return '🥚 ';
  if (t.includes('manzana')) return '🍎 ';
  if (t.includes('pera')) return '🍐 ';
  if (t.includes('banana')) return '🍌 ';
  if (t.includes('compota')) return '🍏 ';
  if (t.includes('galleta')) return '🍪 ';
  if (t.includes('auyama')) return '🎃 ';
  if (t.includes('zanahoria')) return '🥕 ';
  if (t.includes('brócoli')) return '🥦 ';
  if (t.includes('caraota')) return '🫘 ';
  if (t.includes('lenteja')) return '🟤 ';
  if (t.includes('maíz') || t.includes('cereal') || t.includes('avena')) return '🌽 ';
  if (t.includes('puré') || t.includes('papa')) return '🥔 ';
  if (t.includes('arroz')) return '🍚 ';
  if (t.includes('sopa')) return '🍲 ';
  if (t.includes('crema')) return '🥣 ';
  return '🍽️ ';
};

const inferirNutrientesDeReceta = (texto = '', esProteina = false) => {
  const t = texto.toLowerCase();
  const set = new Set();
  if (esProteina || t.includes('pollo') || t.includes('carne') || t.includes('hígado') || t.includes('huevo')) {
    set.add('Proteína');
  }
  if (t.includes('carne') || t.includes('hígado') || t.includes('caraota') || t.includes('lenteja') || t.includes('brócoli') || t.includes('espinaca')) {
    set.add('Hierro');
  }
  if (t.includes('auyama') || t.includes('zanahoria') || t.includes('hígado') || t.includes('batata')) {
    set.add('Vit. A');
  }
  if (t.includes('brócoli') || t.includes('manzana') || t.includes('papa') || t.includes('tomate') || t.includes('papaya')) {
    set.add('Vit. C');
  }
  if (t.includes('arroz') || t.includes('papa') || t.includes('maíz') || t.includes('espagueti') || t.includes('cereal') || t.includes('avena') || t.includes('banana')) {
    set.add('Energía');
  }
  if (t.includes('pera') || t.includes('manzana') || t.includes('caraota') || t.includes('lenteja') || t.includes('verdura') || t.includes('auyama')) {
    set.add('Fibra');
  }
  if (t.includes('fórmula')) {
    set.add('Calcio');
  }
  if (t.includes('aceite') || t.includes('aguacate')) {
    set.add('Grasa buena');
  }
  return Array.from(set);
};

// ==========================================
// ETAPAS DIGESTIVAS, ENZIMAS Y PORCIONES POR MES (SBP / OMS)
// ==========================================
const ETAPAS_DESARROLLO = [
  {
    id: '6m',
    minMes: 6,
    maxMes: 6,
    titulo: '6 Meses · Inicio de Alimentación',
    textura: 'Purés lisos y homogéneos (aplastados o tamizados, sin licuar en exceso).',
    enzimas:
      'La amilasa pancreática aún está madurando, por lo que conviene iniciar con tubérculos y cereales bien cocidos en pequeñas cantidades. La lipasa y proteasas gástricas ya digieren grasas saludables (aceite vegetal crudo) y carnes/huevo bien triturados.',
    porcionComidaG: 80,
    porcionMeriendaG: 70,
    tomaLecheMl: 200,
    lecheObjetivoDia: 750,
    kcalPorKg: 85,
    tips: [
      'Ofrecer alimentos de uno en uno o en combinaciones simples para observar tolerancia.',
      'Agregar 1 cucharadita de aceite vegetal nuevo (oliva o canola) al servir el puré.',
      'No añadir sal, azúcar, miel ni jugos; ofrecer agua natural en vasito tras las comidas.',
    ],
    alimentosSugeridos: [
      { nombre: 'Puré liso de auyama con aceite nuevo', categoria: 'Sopas, Cremas y Purés', kcal_por_gramo: 0.75, es_proteina: false, requiere_aceite: true },
      { nombre: 'Puré de papa y zanahoria con pollo triturado', categoria: 'Con Proteína (Carne/Pollo)', kcal_por_gramo: 0.88, es_proteina: true, requiere_aceite: true },
      { nombre: 'Puré de papa con yema de huevo cocida', categoria: 'Sopas, Cremas y Purés', kcal_por_gramo: 0.90, es_proteina: false, requiere_aceite: true },
      { nombre: 'Crema suave de cereal de arroz', categoria: 'Sopas, Cremas y Purés', kcal_por_gramo: 0.80, es_proteina: false, requiere_aceite: false },
      { nombre: 'Compota lisa de manzana cocida', categoria: 'Compotas y Extras', kcal_por_gramo: 0.70, es_proteina: false, requiere_aceite: false },
      { nombre: 'Compota lisa de pera', categoria: 'Compotas y Extras', kcal_por_gramo: 0.70, es_proteina: false, requiere_aceite: false },
    ],
  },
  {
    id: '7-8m',
    minMes: 7,
    maxMes: 8,
    titulo: '7 a 8 Meses · Transición de Texturas',
    textura: 'Aplastado con tenedor con pequeños grumos blandos para estimular la masticación.',
    enzimas:
      'Aumenta la producción de enzimas pancreáticas y sales biliares, permitiendo digerir mejor legumbres sin piel (caraotas, lentejas) y proteínas animales desmechadas muy finas.',
    porcionComidaG: 110,
    porcionMeriendaG: 90,
    tomaLecheMl: 180,
    lecheObjetivoDia: 650,
    kcalPorKg: 83,
    tips: [
      'Asegurar una fuente de hierro/proteína al día (carne molida suave, pollo desmechado o hígado).',
      'Evitar sopas muy aguadas: priorizar preparaciones espesas que aporten más energía por cucharada.',
      'Mantener intervalos de ~3 horas entre tomas para que llegue con apetito al sólido.',
    ],
    alimentosSugeridos: [
      { nombre: 'Crema espesa de auyama con pollo desmechado', categoria: 'Con Proteína (Carne/Pollo)', kcal_por_gramo: 0.90, es_proteina: true, requiere_aceite: true },
      { nombre: 'Puré de caraotas negras tamizadas con arroz blando', categoria: 'Sopas, Cremas y Purés', kcal_por_gramo: 0.85, es_proteina: false, requiere_aceite: true },
      { nombre: 'Puré de papa, zanahoria y carne molida suave', categoria: 'Con Proteína (Carne/Pollo)', kcal_por_gramo: 0.92, es_proteina: true, requiere_aceite: true },
      { nombre: 'Crema de maíz con huevo cocido aplastado', categoria: 'Sopas, Cremas y Purés', kcal_por_gramo: 0.85, es_proteina: false, requiere_aceite: true },
      { nombre: 'Banana o pera madura aplastada con tenedor', categoria: 'Compotas y Extras', kcal_por_gramo: 0.75, es_proteina: false, requiere_aceite: false },
    ],
  },
  {
    id: '9-11m',
    minMes: 9,
    maxMes: 11,
    titulo: '9 a 11 Meses · Picado Fino y Pinza',
    textura: 'Alimentos picados bien fino, desmechados o en trozos muy blandos que pueda tomar con sus dedos.',
    enzimas:
      'Sistema enzimático preparado para almidones complejos, legumbres enteras bien cocidas, huevo entero y carnes. El exceso de calcio lácteo muy cerca de las comidas puede reducir la absorción de hierro.',
    porcionComidaG: 130,
    porcionMeriendaG: 120,
    tomaLecheMl: 180,
    lecheObjetivoDia: 550,
    kcalPorKg: 82,
    tips: [
      'Espaciar comidas cada 3 a 3.5 horas; limitar la leche a ~500–600 ml/día para no desplazar sólidos.',
      'Pesar el plato antes de servir (meta ~120–150 g) y añadir un chorrito de aceite nuevo en sopas o cremas.',
      'Incluir carne, pollo o hígado de pollo diariamente para cubrir requerimientos de hierro y zinc.',
    ],
    alimentosSugeridos: [
      { nombre: 'Sopa espesa de pollo con verduras y espagueti', categoria: 'Con Proteína (Carne/Pollo)', kcal_por_gramo: 0.90, es_proteina: true, requiere_aceite: true },
      { nombre: 'Arroz blando con carne molida o desmechada', categoria: 'Con Proteína (Carne/Pollo)', kcal_por_gramo: 0.95, es_proteina: true, requiere_aceite: false },
      { nombre: 'Arroz con hígado de pollo picado fino', categoria: 'Con Proteína (Carne/Pollo)', kcal_por_gramo: 0.95, es_proteina: true, requiere_aceite: false },
      { nombre: 'Sopa de lentejas con arroz y zanahoria', categoria: 'Sopas, Cremas y Purés', kcal_por_gramo: 0.85, es_proteina: false, requiere_aceite: true },
      { nombre: 'Compota de manzana o pera + 2 cdas fórmula', categoria: 'Compotas y Extras', kcal_por_gramo: 0.85, es_proteina: false, requiere_aceite: false },
    ],
  },
  {
    id: '12-24m',
    minMes: 12,
    maxMes: 24,
    titulo: '12 a 24 Meses · Integración a Mesa Familiar',
    textura: 'Comida familiar en trozos pequeños y blandos (sin licuar ni colar).',
    enzimas:
      'Madurez digestiva completa para la dieta familiar saludable. Puede consumir lácteos enteros y yogur natural sin azúcar si el pediatra lo indica, manteniendo bajo contenido de sodio.',
    porcionComidaG: 180,
    porcionMeriendaG: 130,
    tomaLecheMl: 180,
    lecheObjetivoDia: 500,
    kcalPorKg: 80,
    tips: [
      'Consolidar 3 comidas principales (desayuno, almuerzo, cena) y 2 meriendas saludables.',
      'Mantener la leche en ~400–500 ml/día para garantizar buen apetito en las comidas sólidas.',
      'Evitar alimentos ultraprocesados, embutidos, frituras y bebidas azucaradas.',
    ],
    alimentosSugeridos: [
      { nombre: 'Plato familiar: arroz, caraotas y pollo en trocitos', categoria: 'Con Proteína (Carne/Pollo)', kcal_por_gramo: 1.05, es_proteina: true, requiere_aceite: false },
      { nombre: 'Pasta corta con carne molida y vegetales', categoria: 'Con Proteína (Carne/Pollo)', kcal_por_gramo: 1.00, es_proteina: true, requiere_aceite: false },
      { nombre: 'Puré de papa con huevo revuelto o cocido', categoria: 'Sopas, Cremas y Purés', kcal_por_gramo: 0.95, es_proteina: false, requiere_aceite: false },
      { nombre: 'Avena cocida con fruta picada', categoria: 'Compotas y Extras', kcal_por_gramo: 0.85, es_proteina: false, requiere_aceite: false },
    ],
  },
];

const obtenerEtapaPorEdad = (meses) => {
  const m = Math.max(6, Math.min(24, Number(meses) || 11));
  return ETAPAS_DESARROLLO.find((e) => m >= e.minMes && m <= e.maxMes) || ETAPAS_DESARROLLO[2];
};

const construirHorarioPorEtapa = (etapa) => [
  {
    hora: '06:30',
    hora12: '06:30 AM',
    emoji: '🌅',
    titulo: '1. Desayuno · Despertar',
    objetivoLeche: etapa.tomaLecheMl,
    objetivoComida: etapa.porcionMeriendaG,
  },
  {
    hora: '09:30',
    hora12: '09:30 AM',
    emoji: '🍏',
    titulo: '2. Merienda Mañana',
    objetivoLeche: Math.max(120, etapa.tomaLecheMl - 30),
    objetivoComida: etapa.porcionMeriendaG,
  },
  {
    hora: '12:30',
    hora12: '12:30 PM',
    emoji: '🍲',
    titulo: '3. Almuerzo Principal',
    objetivoLeche: etapa.tomaLecheMl,
    objetivoComida: etapa.porcionComidaG,
  },
  {
    hora: '16:00',
    hora12: '04:00 PM',
    emoji: '🌤️',
    titulo: '4. Merienda Tarde',
    objetivoLeche: etapa.tomaLecheMl,
    objetivoComida: etapa.porcionMeriendaG,
  },
  {
    hora: '19:00',
    hora12: '07:00 PM',
    emoji: '🍽️',
    titulo: '5. Cena Principal',
    objetivoLeche: etapa.tomaLecheMl,
    objetivoComida: etapa.porcionComidaG,
  },
  {
    hora: '21:00',
    hora12: '09:00 PM',
    emoji: '🌙',
    titulo: '6. Toma Nocturna (Opcional)',
    objetivoLeche: etapa.tomaLecheMl,
    objetivoComida: etapa.porcionMeriendaG,
  },
];

// ==========================================
// CURVAS SBP / OMS (PESO PARA EDAD - NIÑOS 6 A 24 MESES, KG)
// ==========================================
const CURVA_SBP_NINOS = {
  6:  { min: 6.4,  mediana: 7.9,  max: 9.8  },
  7:  { min: 6.7,  mediana: 8.3,  max: 10.3 },
  8:  { min: 6.9,  mediana: 8.6,  max: 10.7 },
  9:  { min: 7.1,  mediana: 8.9,  max: 11.0 },
  10: { min: 7.4,  mediana: 9.2,  max: 11.4 },
  11: { min: 7.6,  mediana: 9.4,  max: 11.7 },
  12: { min: 7.7,  mediana: 9.6,  max: 12.0 },
  13: { min: 7.9,  mediana: 9.9,  max: 12.3 },
  14: { min: 8.1,  mediana: 10.1, max: 12.6 },
  15: { min: 8.3,  mediana: 10.3, max: 12.8 },
  16: { min: 8.4,  mediana: 10.5, max: 13.1 },
  17: { min: 8.6,  mediana: 10.7, max: 13.4 },
  18: { min: 8.8,  mediana: 10.9, max: 13.7 },
  19: { min: 8.9,  mediana: 11.1, max: 13.9 },
  20: { min: 9.1,  mediana: 11.3, max: 14.2 },
  21: { min: 9.2,  mediana: 11.5, max: 14.5 },
  22: { min: 9.4,  mediana: 11.8, max: 14.7 },
  23: { min: 9.5,  mediana: 12.0, max: 15.0 },
  24: { min: 9.7,  mediana: 12.2, max: 15.3 },
};

const OPCIONES_ML = [90, 120, 150, 180, 210];
const OPCIONES_AGUA = [30, 50, 80, 100, 150];
const OPCIONES_GRAMOS = [60, 90, 120, 130, 150, 180];
const CUIDADORES = [
  { nombre: 'Papá', emoji: '👨' },
  { nombre: 'Mamá', emoji: '👩' },
  { nombre: 'Cuidadora', emoji: '👩‍🍼' },
];
const CATEGORIAS_ORDEN = [
  'Con Proteína (Carne/Pollo)',
  'Sopas, Cremas y Purés',
  'Compotas y Extras',
];

// ==========================================
// UTILIDADES DE FECHA Y HORA (12H AM/PM)
// ==========================================
const pad2 = (n) => String(n).padStart(2, '0');

const fechaLocalISO = (fechaObj = new Date()) => {
  const y = fechaObj.getFullYear();
  const m = pad2(fechaObj.getMonth() + 1);
  const d = pad2(fechaObj.getDate());
  return `${y}-${m}-${d}`;
};

const ayerLocalISO = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return fechaLocalISO(d);
};

const etiquetaFechaCorta = (fechaStr) => {
  if (!fechaStr || fechaStr === fechaLocalISO()) return 'Hoy';
  if (fechaStr === ayerLocalISO()) return 'Ayer';
  const [y, m, d] = fechaStr.split('-');
  return `${d}/${m}/${y}`;
};

const de24a12 = (hora24) => {
  const [hStr, mStr] = hora24.split(':');
  let h = parseInt(hStr, 10);
  const m = parseInt(mStr, 10);
  const periodo = h >= 12 ? 'PM' : 'AM';
  h = h % 12;
  if (h === 0) h = 12;
  return { hora12: pad2(h), minuto: pad2(m), periodo };
};

const ahoraEn12 = () => {
  const d = new Date();
  let h = d.getHours();
  const m = d.getMinutes();
  const periodo = h >= 12 ? 'PM' : 'AM';
  h = h % 12;
  if (h === 0) h = 12;
  return { hora12: pad2(h), minuto: pad2(m), periodo };
};

const aMinutosDesdeMedianoche = (hora12Str, minStr, periodo) => {
  let h = parseInt(hora12Str, 10);
  const m = parseInt(minStr, 10);
  if (isNaN(h) || isNaN(m)) return 0;
  h = Math.max(1, Math.min(12, h)) % 12;
  if (periodo === 'PM') h += 12;
  return h * 60 + Math.max(0, Math.min(59, m));
};

const minutosA12 = (totalMin) => {
  const normalizado = ((totalMin % 1440) + 1440) % 1440;
  const h24 = Math.floor(normalizado / 60);
  const m = normalizado % 60;
  const periodo = h24 >= 12 ? 'PM' : 'AM';
  let h12 = h24 % 12;
  if (h12 === 0) h12 = 12;
  return { hora12: pad2(h12), minuto: pad2(m), periodo };
};

const formatearHora12 = (h, m, p) =>
  `${pad2(parseInt(h, 10) || 12)}:${pad2(parseInt(m, 10) || 0)} ${p}`;

const construirTimestampISO = (fechaStr, hora12Str, minStr, periodo) => {
  const segura = fechaStr || fechaLocalISO();
  const [y, m, d] = segura.split('-').map(Number);
  let h24 = Math.max(1, Math.min(12, parseInt(hora12Str, 10) || 12)) % 12;
  if (periodo === 'PM') h24 += 12;
  const min = Math.max(0, Math.min(59, parseInt(minStr, 10) || 0));
  const fechaLocal = new Date(y, m - 1, d, h24, min, 0, 0);
  return fechaLocal.toISOString();
};

// ==========================================
// CLAVES DE COLOR: CANTIDAD (NARANJA -> AZUL)
// ==========================================
const obtenerEstiloCantidad = (logrado, objetivo, yaPasoHora = true) => {
  if (!objetivo || objetivo <= 0) {
    return {
      etiqueta: logrado > 0 ? 'Registrado' : 'Extra',
      barra: 'bg-sky-600',
      badge: 'bg-sky-100 text-sky-900 border-sky-300',
      bordeCard: 'border-l-sky-600',
      porcentaje: 100,
    };
  }
  const pct = Math.round((logrado / objetivo) * 100);
  if (logrado <= 0) {
    if (!yaPasoHora) {
      return {
        etiqueta: 'Próximo',
        barra: 'bg-stone-300',
        badge: 'bg-stone-100 text-stone-600 border-stone-300',
        bordeCard: 'border-l-stone-300',
        porcentaje: 0,
      };
    }
    return {
      etiqueta: 'Faltó (0%)',
      barra: 'bg-orange-600',
      badge: 'bg-orange-100 text-orange-900 border-orange-300',
      bordeCard: 'border-l-orange-600',
      porcentaje: 0,
    };
  }
  if (pct < 70) {
    return {
      etiqueta: `Incompleto (${pct}%)`,
      barra: 'bg-amber-500',
      badge: 'bg-amber-100 text-amber-900 border-amber-300',
      bordeCard: 'border-l-amber-500',
      porcentaje: pct,
    };
  }
  if (pct < 95) {
    return {
      etiqueta: `Casi completo (${pct}%)`,
      barra: 'bg-sky-500',
      badge: 'bg-sky-100 text-sky-900 border-sky-300',
      bordeCard: 'border-l-sky-500',
      porcentaje: pct,
    };
  }
  return {
    etiqueta: `Logrado (${pct}%)`,
    barra: 'bg-blue-700',
    badge: 'bg-blue-100 text-blue-900 border-blue-300',
    bordeCard: 'border-l-blue-700',
    porcentaje: Math.min(100, pct),
  };
};

// ==========================================
// CLAVES DE COLOR: EXACTITUD HORARIA (VERDE -> ROJO)
// ==========================================
const obtenerEstiloPuntualidad = (diffMinutos, registrado, yaPasoHora = true) => {
  if (!registrado) {
    if (!yaPasoHora) {
      return {
        texto: 'En espera',
        badge: 'bg-stone-100 text-stone-600 border-stone-300',
      };
    }
    return {
      texto: 'Sin registrar',
      badge: 'bg-red-100 text-red-800 border-red-300',
    };
  }

  const absDiff = Math.abs(diffMinutos || 0);
  const signo = diffMinutos > 0 ? `+${diffMinutos}` : `${diffMinutos}`;

  if (absDiff <= 10) {
    return {
      texto: absDiff === 0 ? 'Puntual (0m)' : `En hora (${signo}m)`,
      badge: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    };
  }
  if (absDiff <= 25) {
    return {
      texto: `Leve desvío (${signo}m)`,
      badge: 'bg-lime-100 text-lime-900 border-lime-300',
    };
  }
  if (absDiff <= 45) {
    return {
      texto: `Demorado (${signo}m)`,
      badge: 'bg-orange-100 text-orange-900 border-orange-300',
    };
  }
  return {
    texto: `Fuera de hora (${signo}m)`,
    badge: 'bg-red-100 text-red-900 border-red-300',
  };
};

// ==========================================
// CÁLCULOS NUTRICIONALES SBP / OMS
// ==========================================
const calcularMetasDiarias = (pesoKg, edadMeses) => {
  const etapa = obtenerEtapaPorEdad(edadMeses);
  const metaKcal = Math.round(pesoKg * etapa.kcalPorKg);
  const metaHidratacionMl =
    pesoKg <= 10 ? Math.round(pesoKg * 100) : Math.round(1000 + (pesoKg - 10) * 50);
  const aguaSugeridaMl = Math.max(150, metaHidratacionMl - etapa.lecheObjetivoDia);
  return {
    metaKcal,
    metaHidratacionMl,
    lecheSugeridaMl: etapa.lecheObjetivoDia,
    aguaSugeridaMl,
    etapa,
  };
};

const analizarCurvaSBP = (pesoKg, edadMeses) => {
  const mesClave = Math.max(6, Math.min(24, Math.round(edadMeses)));
  const ref = CURVA_SBP_NINOS[mesClave];

  let estado = 'Peso adecuado para la edad (Eutrófico)';
  let color = 'bg-emerald-100 text-emerald-900 border-emerald-300';

  if (pesoKg < ref.min) {
    estado = 'Por debajo del rango esperado (< -2 DE)';
    color = 'bg-red-100 text-red-900 border-red-300';
  } else if (pesoKg > ref.max) {
    estado = 'Por encima del rango esperado (> +2 DE)';
    color = 'bg-amber-100 text-amber-900 border-amber-300';
  }

  const limiteInf = ref.min - 1;
  const limiteSup = ref.max + 1;
  const porcentaje = Math.max(
    2,
    Math.min(98, ((pesoKg - limiteInf) / (limiteSup - limiteInf)) * 100)
  );

  return { ref, estado, color, porcentaje, mesClave };
};

export default function App() {
  const [vista, setVista] = useState('agenda'); // 'agenda' | 'registrar' | 'calculadora' | 'comparativa' | 'crecimiento'
  const [fechaAgenda, setFechaAgenda] = useState(fechaLocalISO());
  const fechaAgendaRef = useRef(fechaAgenda);

  const [registrosFecha, setRegistrosFecha] = useState([]);
  const [catalogo, setCatalogo] = useState([]);
  const [historialPeso, setHistorialPeso] = useState([]);
  const [resumenDias, setResumenDias] = useState([]);

  const [cuidador, setCuidador] = useState('Papá');
  const [tab, setTab] = useState('leche'); // 'leche' | 'comida' | 'agua' | 'panal'

  // Modo de selección de comida: 'ismael' (Receta + extras) | 'ingredientes' (Armar libre) | 'etapa' (Guía edad)
  const [origenMenu, setOrigenMenu] = useState('ismael');
  const [formatoPlato, setFormatoPlato] = useState(FORMATOS_PLATO[0]);
  const [ingredientesIds, setIngredientesIds] = useState([]); // Multi-selección libre o extras sobre receta
  const [mostrarExtrasReceta, setMostrarExtrasReceta] = useState(false);

  // Estados del formulario: FECHA + HORA FLEXIBLE AM/PM
  const [fechaRegistro, setFechaRegistro] = useState(fechaLocalISO());
  const [horarioRef, setHorarioRef] = useState('Libre');
  const initHora = ahoraEn12();
  const [horaInput, setHoraInput] = useState(initHora.hora12);
  const [minutoInput, setMinutoInput] = useState(initHora.minuto);
  const [periodoInput, setPeriodoInput] = useState(initHora.periodo);

  const [estadoCumplimiento, setEstadoCumplimiento] = useState('cumplido');
  const [mlSeleccionado, setMlSeleccionado] = useState(180);
  const [aguaSeleccionada, setAguaSeleccionada] = useState(50);
  const [categoriaComida, setCategoriaComida] = useState(CATEGORIAS_ORDEN[0]);
  const [alimentoSeleccionado, setAlimentoSeleccionado] = useState(null);
  const [gramosSeleccionados, setGramosSeleccionados] = useState(130);
  const [panalSeleccionado, setPanalSeleccionado] = useState('Pipí');
  const [observacion, setObservacion] = useState('');
  const [guardando, setGuardando] = useState(false);

  // Estados del simulador / calculadora por meses y peso
  const [simEdad, setSimEdad] = useState(11);
  const [simPeso, setSimPeso] = useState(9.4);

  // Estados de control de crecimiento
  const [nuevoPeso, setNuevoPeso] = useState('9.4');
  const [nuevaTalla, setNuevaTalla] = useState('74.0');
  const [nuevaEdad, setNuevaEdad] = useState('11');
  const [notaPeso, setNotaPeso] = useState('');

  // Alarma
  const [alarmaActiva, setAlarmaActiva] = useState(false);
  const [alertaActual, setAlertaActual] = useState(null);
  const ultimaHoraAlertada = useRef('');

  useEffect(() => {
    cargarTodo();

    const canalRegistros = supabase
      .channel('cambios-registros')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'registros' }, () => {
        cargarRegistrosPorFecha(fechaAgendaRef.current);
        cargarResumenDias();
      })
      .subscribe();

    const canalPeso = supabase
      .channel('cambios-peso')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'perfil_crecimiento' }, () => {
        cargarHistorialPeso();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(canalRegistros);
      supabase.removeChannel(canalPeso);
    };
  }, []);

  useEffect(() => {
    fechaAgendaRef.current = fechaAgenda;
    cargarRegistrosPorFecha(fechaAgenda);
  }, [fechaAgenda]);

  async function cargarTodo() {
    await Promise.all([
      cargarCatalogo(),
      cargarRegistrosPorFecha(fechaAgendaRef.current),
      cargarHistorialPeso(),
      cargarResumenDias(),
    ]);
  }

  async function cargarCatalogo() {
    const { data, error } = await supabase
      .from('catalogo_alimentos')
      .select('*')
      .eq('activo', true)
      .order('id', { ascending: true });

    if (!error && data && data.length > 0) {
      setCatalogo(data);
      const primero = data.find((a) => a.categoria === CATEGORIAS_ORDEN[0]) || data[0];
      setAlimentoSeleccionado((prev) => prev || primero);
    }
  }

  async function cargarRegistrosPorFecha(fechaStr) {
    if (!fechaStr) return;
    const [y, m, d] = fechaStr.split('-').map(Number);
    const inicio = new Date(y, m - 1, d, 0, 0, 0, 0);
    const fin = new Date(y, m - 1, d, 23, 59, 59, 999);

    const { data, error } = await supabase
      .from('registros')
      .select('*')
      .gte('created_at', inicio.toISOString())
      .lte('created_at', fin.toISOString())
      .order('created_at', { ascending: true });

    if (!error && data) setRegistrosFecha(data);
  }

  async function cargarHistorialPeso() {
    const { data, error } = await supabase
      .from('perfil_crecimiento')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      setHistorialPeso(data);
      const p = Number(data[0].peso_kg);
      const e = Number(data[0].edad_meses);
      setNuevoPeso(String(p));
      setNuevaTalla(data[0].talla_cm ? String(data[0].talla_cm) : '');
      setNuevaEdad(String(e));
      setSimPeso(p);
      setSimEdad(e);
    }
  }

  async function cargarResumenDias() {
    const { data, error } = await supabase
      .from('resumen_diario')
      .select('*')
      .limit(14);

    if (!error && data) setResumenDias(data);
  }

  // Datos actuales activos de Ismael
  const pesoActual = historialPeso.length > 0 ? Number(historialPeso[0].peso_kg) : 9.4;
  const edadActual = historialPeso.length > 0 ? Number(historialPeso[0].edad_meses) : 11;
  const metasActivas = calcularMetasDiarias(pesoActual, edadActual);
  const etapaActual = metasActivas.etapa;
  const HORARIO_BASE = construirHorarioPorEtapa(etapaActual);
  const analisisSBP = analizarCurvaSBP(pesoActual, edadActual);

  // Motor de Alarma
  useEffect(() => {
    if (!alarmaActiva) return;

    const intervalo = setInterval(() => {
      const ahora = new Date();
      const horaActual = ahora.toTimeString().slice(0, 5);

      const eventoToca = HORARIO_BASE.find((h) => h.hora === horaActual);
      const yaRegistrado =
        fechaAgendaRef.current === fechaLocalISO() &&
        registrosFecha.some((r) => r.horario_ref === horaActual);

      if (eventoToca && !yaRegistrado && ultimaHoraAlertada.current !== horaActual) {
        ultimaHoraAlertada.current = horaActual;
        setAlertaActual(eventoToca);
        reproducirSonidoAlarma();
        enviarNotificacionNavegador(eventoToca);
      }
    }, 15000);

    return () => clearInterval(intervalo);
  }, [alarmaActiva, registrosFecha, edadActual]);

  function reproducirSonidoAlarma() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
      console.log('Audio bloqueado');
    }
  }

  function enviarNotificacionNavegador(evento) {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(`⏰ Hora de Ismael: ${evento.titulo}`, {
        body: `${evento.hora12} · ¿Leche (${evento.objetivoLeche}ml) o Comida (${evento.objetivoComida}g)?`,
      });
    }
  }

  function toggleAlarma() {
    if (!alarmaActiva && 'Notification' in window) {
      Notification.requestPermission();
    }
    setAlarmaActiva(!alarmaActiva);
  }

  function toggleIngrediente(id) {
    setIngredientesIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  // Calcula en vivo el plato armado (ya sea receta, receta + extras, o ingredientes puros)
  const construirResumenPlatoComida = () => {
    const seleccionados = TODOS_INGREDIENTES.filter((ing) => ingredientesIds.includes(ing.id));
    const ingPeso = seleccionados.filter((i) => i.tipoCalc === 'peso');
    const ingBonus = seleccionados.filter((i) => i.tipoCalc === 'bonus');
    const bonusKcal = ingBonus.reduce((acc, i) => acc + (i.kcalBonus || 0), 0);

    if (origenMenu === 'ingredientes') {
      const requierePeso = ingPeso.length > 0;
      const kcalPromedioG =
        ingPeso.length > 0
          ? ingPeso.reduce((acc, i) => acc + i.kcalPorG, 0) / ingPeso.length
          : 0;
      const cantReal = estadoCumplimiento === 'no_comio' || !requierePeso ? 0 : Number(gramosSeleccionados);
      const calorias =
        estadoCumplimiento === 'no_comio'
          ? 0
          : Math.round(cantReal * kcalPromedioG) + bonusKcal;
      const tieneProteina =
        estadoCumplimiento !== 'no_comio' && seleccionados.some((i) => i.esProteina);

      const listaTexto = seleccionados.map((i) => `${i.emoji} ${i.nombre}`).join(' + ');
      const detalle =
        seleccionados.length > 0
          ? `${formatoPlato.emoji} ${formatoPlato.label}: ${listaTexto}`
          : '';

      const nutrientes = Array.from(new Set(seleccionados.flatMap((i) => i.nutrientes)));

      return {
        valido: seleccionados.length > 0,
        detalle,
        calorias,
        tieneProteina,
        requierePeso,
        alimentoId: null,
        nutrientes,
        conteoExtras: seleccionados.length,
      };
    }

    // Modo 'ismael' (Receta lista + extras opcionales) o 'etapa' (Guía por edad)
    const receta = alimentoSeleccionado;
    if (!receta) {
      return {
        valido: false,
        detalle: '',
        calorias: 0,
        tieneProteina: false,
        requierePeso: true,
        alimentoId: null,
        nutrientes: [],
        conteoExtras: 0,
      };
    }

    const esFijaReceta = (receta.kcal_fija || 0) > 0;
    const requierePeso = !esFijaReceta || ingPeso.length > 0;

    const tasasKcal = [];
    if (!esFijaReceta) tasasKcal.push(Number(receta.kcal_por_gramo || 0.85));
    ingPeso.forEach((i) => tasasKcal.push(i.kcalPorG));

    const kcalPromedioG =
      tasasKcal.length > 0 ? tasasKcal.reduce((a, b) => a + b, 0) / tasasKcal.length : 0;

    const cantReal =
      estadoCumplimiento === 'no_comio' || !requierePeso ? 0 : Number(gramosSeleccionados);

    const calorias =
      estadoCumplimiento === 'no_comio'
        ? 0
        : (esFijaReceta ? receta.kcal_fija : 0) +
          (requierePeso ? Math.round(cantReal * kcalPromedioG) : 0) +
          bonusKcal;

    const tieneProteina =
      estadoCumplimiento !== 'no_comio' &&
      (Boolean(receta.es_proteina) || seleccionados.some((i) => i.esProteina));

    const emojiBase = obtenerEmojiAlimento(receta.nombre, 'comida');
    const extrasTexto =
      seleccionados.length > 0
        ? ' + ' + seleccionados.map((i) => `${i.emoji} ${i.nombre}`).join(' + ')
        : '';
    const detalle = `${emojiBase}${receta.nombre}${extrasTexto}`;

    const nutrientesBase = inferirNutrientesDeReceta(receta.nombre, receta.es_proteina);
    const nutrientesExtras = seleccionados.flatMap((i) => i.nutrientes);
    const nutrientes = Array.from(new Set([...nutrientesBase, ...nutrientesExtras]));

    return {
      valido: true,
      detalle,
      calorias,
      tieneProteina,
      requierePeso,
      alimentoId: typeof receta.id === 'number' ? receta.id : null,
      nutrientes,
      conteoExtras: seleccionados.length,
    };
  };

  const resumenPlato = construirResumenPlatoComida();

  const calcularDiferenciaActual = () => {
    if (horarioRef === 'Libre') return 0;
    const [hPlan, mPlan] = horarioRef.split(':').map(Number);
    const minPlan = hPlan * 60 + mPlan;
    const minReal = aMinutosDesdeMedianoche(horaInput, minutoInput, periodoInput);
    return minReal - minPlan;
  };

  function aplicarDesfaseMinutos(minutosOffset) {
    let baseMin;
    if (horarioRef !== 'Libre') {
      const [hPlan, mPlan] = horarioRef.split(':').map(Number);
      baseMin = hPlan * 60 + mPlan;
    } else {
      const d = new Date();
      baseMin = d.getHours() * 60 + d.getMinutes();
    }
    const nueva = minutosA12(baseMin + minutosOffset);
    setHoraInput(nueva.hora12);
    setMinutoInput(nueva.minuto);
    setPeriodoInput(nueva.periodo);
  }

  function abrirRegistroDesdeHorario(item, tipoElegido = null, fechaDestino = null) {
    if (fechaDestino) {
      setFechaRegistro(fechaDestino);
    }
    setHorarioRef(item.hora);
    const h12 = de24a12(item.hora);
    setHoraInput(h12.hora12);
    setMinutoInput(h12.minuto);
    setPeriodoInput(h12.periodo);
    setEstadoCumplimiento('cumplido');
    setMlSeleccionado(item.objetivoLeche);
    setGramosSeleccionados(item.objetivoComida);

    if (tipoElegido === 'leche' || tipoElegido === 'comida') {
      setTab(tipoElegido);
    } else if (tab !== 'leche' && tab !== 'comida') {
      setTab('leche');
    }

    setVista('registrar');
  }

  function abrirRegistroLibre(fechaDestino = null) {
    setFechaRegistro(fechaDestino || fechaAgenda);
    setHorarioRef('Libre');
    const ahora = ahoraEn12();
    setHoraInput(ahora.hora12);
    setMinutoInput(ahora.minuto);
    setPeriodoInput(ahora.periodo);
    setEstadoCumplimiento('cumplido');
    setVista('registrar');
  }

  function cambiarCategoria(cat) {
    setCategoriaComida(cat);
    const itemsCat = catalogo.filter((a) => a.categoria === cat);
    if (itemsCat.length > 0) setAlimentoSeleccionado(itemsCat[0]);
  }

  // Guardar registro en Supabase sin tocar el esquema existente
  async function guardarRegistro(datosAlarmaLeche = null) {
    if (!datosAlarmaLeche && tab === 'comida' && !resumenPlato.valido) {
      alert('Selecciona al menos una receta o ingrediente antes de guardar.');
      return;
    }

    setGuardando(true);
    let nuevoRegistro;
    const fechaFinal = datosAlarmaLeche ? fechaLocalISO() : fechaRegistro || fechaLocalISO();

    if (datosAlarmaLeche) {
      const h12 = de24a12(datosAlarmaLeche.hora);
      nuevoRegistro = {
        created_at: construirTimestampISO(fechaFinal, h12.hora12, h12.minuto, h12.periodo),
        tipo: 'leche',
        alimento_id: null,
        detalle: '🍼 Leche',
        horario_ref: datosAlarmaLeche.hora,
        hora_real: datosAlarmaLeche.hora12,
        diferencia_minutos: 0,
        cantidad_objetivo: datosAlarmaLeche.objetivoLeche,
        cantidad: datosAlarmaLeche.objetivoLeche,
        unidad: 'ml',
        calorias: Math.round(datosAlarmaLeche.objetivoLeche * 0.67),
        tiene_proteina: false,
        cumplido: true,
        estado_cumplimiento: 'cumplido',
        observacion: 'Confirmado puntual',
        cuidador,
      };
    } else {
      const horaRealStr = formatearHora12(horaInput, minutoInput, periodoInput);
      const createdAtISO = construirTimestampISO(fechaFinal, horaInput, minutoInput, periodoInput);
      const diffMin = calcularDiferenciaActual();
      const itemPlan = HORARIO_BASE.find((h) => h.hora === horarioRef);

      if (tab === 'leche') {
        const cantReal = estadoCumplimiento === 'no_comio' ? 0 : Number(mlSeleccionado);
        nuevoRegistro = {
          created_at: createdAtISO,
          tipo: 'leche',
          alimento_id: null,
          detalle: '🍼 Leche',
          horario_ref: horarioRef,
          hora_real: horaRealStr,
          diferencia_minutos: diffMin,
          cantidad_objetivo: itemPlan ? itemPlan.objetivoLeche : etapaActual.tomaLecheMl,
          cantidad: cantReal,
          unidad: 'ml',
          calorias: Math.round(cantReal * 0.67),
          tiene_proteina: false,
          cumplido: estadoCumplimiento === 'cumplido',
          estado_cumplimiento: estadoCumplimiento,
          observacion,
          cuidador,
        };
      } else if (tab === 'agua') {
        const cantReal = estadoCumplimiento === 'no_comio' ? 0 : Number(aguaSeleccionada);
        nuevoRegistro = {
          created_at: createdAtISO,
          tipo: 'agua',
          alimento_id: null,
          detalle: '💧 Agua',
          horario_ref: horarioRef,
          hora_real: horaRealStr,
          diferencia_minutos: diffMin,
          cantidad_objetivo: Number(aguaSeleccionada),
          cantidad: cantReal,
          unidad: 'ml',
          calorias: 0,
          tiene_proteina: false,
          cumplido: estadoCumplimiento === 'cumplido',
          estado_cumplimiento: estadoCumplimiento,
          observacion,
          cuidador,
        };
      } else if (tab === 'comida') {
        const cantReal =
          estadoCumplimiento === 'no_comio' || !resumenPlato.requierePeso
            ? 0
            : Number(gramosSeleccionados);
        nuevoRegistro = {
          created_at: createdAtISO,
          tipo: 'comida',
          alimento_id: resumenPlato.alimentoId,
          detalle: resumenPlato.detalle,
          horario_ref: horarioRef,
          hora_real: horaRealStr,
          diferencia_minutos: diffMin,
          cantidad_objetivo: resumenPlato.requierePeso
            ? itemPlan
              ? itemPlan.objetivoComida
              : etapaActual.porcionComidaG
            : 0,
          cantidad: cantReal,
          unidad: resumenPlato.requierePeso ? 'g' : '',
          calorias: resumenPlato.calorias,
          tiene_proteina: resumenPlato.tieneProteina,
          cumplido: estadoCumplimiento === 'cumplido',
          estado_cumplimiento: estadoCumplimiento,
          observacion,
          cuidador,
        };
      } else {
        const emojiPanal = panalSeleccionado === 'Pipí' ? '💧' : panalSeleccionado === 'Popó' ? '💩' : '🧷';
        nuevoRegistro = {
          created_at: createdAtISO,
          tipo: 'panal',
          alimento_id: null,
          detalle: `${emojiPanal} Pañal: ${panalSeleccionado}`,
          horario_ref: 'Libre',
          hora_real: horaRealStr,
          diferencia_minutos: 0,
          cantidad_objetivo: 0,
          cantidad: 0,
          unidad: '',
          calorias: 0,
          tiene_proteina: false,
          cumplido: true,
          estado_cumplimiento: 'cumplido',
          observacion,
          cuidador,
        };
      }
    }

    const { error } = await supabase.from('registros').insert([nuevoRegistro]);
    if (error) {
      alert('No se pudo guardar el registro: ' + error.message);
      setGuardando(false);
      return;
    }

    setAlertaActual(null);
    setObservacion('');
    setHorarioRef('Libre');
    setEstadoCumplimiento('cumplido');
    setIngredientesIds([]);
    setMostrarExtrasReceta(false);
    setFechaAgenda(fechaFinal);
    fechaAgendaRef.current = fechaFinal;
    await Promise.all([cargarRegistrosPorFecha(fechaFinal), cargarResumenDias()]);
    setGuardando(false);
    setVista('agenda');
  }

  async function guardarPesoDirecto(pesoVal, edadVal, tallaVal = null, notaVal = '') {
    setGuardando(true);
    await supabase.from('perfil_crecimiento').insert([
      {
        peso_kg: parseFloat(pesoVal),
        talla_cm: tallaVal ? parseFloat(tallaVal) : null,
        edad_meses: parseInt(edadVal, 10),
        notas: notaVal,
      },
    ]);
    setGuardando(false);
  }

  async function guardarPesoForm(e) {
    e.preventDefault();
    if (!nuevoPeso || !nuevaEdad) return;
    await guardarPesoDirecto(nuevoPeso, nuevaEdad, nuevaTalla, notaPeso);
    setNotaPeso('');
  }

  async function eliminarRegistro(id) {
    if (confirm('¿Eliminar este registro de la agenda?')) {
      await supabase.from('registros').delete().eq('id', id);
    }
  }

  function cambiarDiaAgenda(delta) {
    const [y, m, d] = fechaAgenda.split('-').map(Number);
    const nueva = new Date(y, m - 1, d + delta);
    setFechaAgenda(fechaLocalISO(nueva));
  }

  // Totales de la fecha seleccionada en Agenda
  const totalLeche = registrosFecha.filter((r) => r.tipo === 'leche').reduce((acc, r) => acc + r.cantidad, 0);
  const totalAgua = registrosFecha.filter((r) => r.tipo === 'agua').reduce((acc, r) => acc + r.cantidad, 0);
  const totalComida = registrosFecha.filter((r) => r.tipo === 'comida').reduce((acc, r) => acc + r.cantidad, 0);
  const comioProteina = registrosFecha.some((r) => r.tiene_proteina && r.estado_cumplimiento !== 'no_comio');

  const caloriasDia = registrosFecha.reduce((acc, r) => acc + (r.calorias || 0), 0);
  const liquidosDia = totalLeche + totalAgua;
  const pctKcal = Math.min(100, Math.round((caloriasDia / metasActivas.metaKcal) * 100));
  const pctLiquidos = Math.min(100, Math.round((liquidosDia / metasActivas.metaHidratacionMl) * 100));

  const registrosFueraHorario = registrosFecha.filter((r) => r.horario_ref === 'Libre');

  const hoyStr = fechaLocalISO();
  const ayerStr = ayerLocalISO();
  const esHoy = fechaAgenda === hoyStr;
  const esFechaAnteriorRegistro = fechaRegistro !== hoyStr;

  const ahoraMin = new Date().getHours() * 60 + new Date().getMinutes();
  const yaPaso = (hora24) => {
    if (!esHoy) return fechaAgenda < hoyStr;
    const [h, m] = hora24.split(':').map(Number);
    return ahoraMin > h * 60 + m + 15;
  };

  const diffActual = calcularDiferenciaActual();
  const alimentosCategoriaActual = catalogo.filter((a) => a.categoria === categoriaComida);

  const simMetas = calcularMetasDiarias(simPeso, simEdad);
  const simCurva = analizarCurvaSBP(simPeso, simEdad);

  // Bloque reutilizable de selección múltiple de ingredientes con emojis
  const renderGridIngredientes = (compacto = false) => (
    <div className="space-y-3">
      {GRUPOS_INGREDIENTES.map((grupo) => (
        <div key={grupo.id} className="space-y-1.5">
          <p className="text-[11px] font-bold text-[#6e6254] tracking-wide px-0.5">
            <span className="emoji-ico">{grupo.titulo}</span>
          </p>
          <div className={`grid ${compacto ? 'grid-cols-2' : 'grid-cols-2'} gap-1.5`}>
            {grupo.items.map((ing) => {
              const activo = ingredientesIds.includes(ing.id);
              return (
                <button
                  key={ing.id}
                  type="button"
                  onClick={() => toggleIngrediente(ing.id)}
                  className={`px-2.5 py-2 rounded-xl text-left text-xs font-semibold flex items-center justify-between gap-1.5 ${
                    activo ? 'chip-3d-active' : 'chip-3d text-[#3d352e]'
                  }`}
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <span className="emoji-ico text-sm">{ing.emoji}</span>
                    <span className="truncate">{ing.nombre}</span>
                  </span>
                  {activo ? (
                    <span className="text-[11px] font-bold text-emerald-800 shrink-0">✓</span>
                  ) : ing.esProteina ? (
                    <span className="text-[9px] font-bold bg-amber-100 text-amber-900 px-1 py-0.5 rounded shrink-0">
                      Prot
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-md mx-auto p-4 pb-24 text-[#2e2924]">
      {/* ========================================== */}
      {/* CABECERA LUJOSA VINTAGE                    */}
      {/* ========================================== */}
      <header className="card-vintage rounded-3xl p-4 mb-4 flex justify-between items-center">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#9c7a3c] font-bold">
            <Sparkles size={12} /> {etapaActual.titulo.split('·')[0]}
          </div>
          <h1 className="font-luxury text-3xl font-bold text-[#2b241d] leading-tight">
            <span className="emoji-ico mr-1">👶</span>Diario de Ismael
          </h1>
          <p className="text-xs text-[#6e6254] font-medium">
            {edadActual} meses · <strong>{pesoActual} kg</strong> · Meta: {metasActivas.metaKcal} kcal / {metasActivas.metaHidratacionMl} ml
          </p>
        </div>

        <button
          onClick={toggleAlarma}
          className={`btn-3d px-3 py-2.5 rounded-2xl text-xs font-bold flex flex-col items-center gap-1 ${
            alarmaActiva ? 'btn-3d-gold' : 'btn-3d-cream'
          }`}
        >
          {alarmaActiva ? <Bell size={16} /> : <BellOff size={16} />}
          <span>{alarmaActiva ? 'Alarma ON' : 'Alarma'}</span>
        </button>
      </header>

      {/* ========================================== */}
      {/* NAVEGACIÓN PRINCIPAL EN BOTONES 3D         */}
      {/* ========================================== */}
      <nav className="grid grid-cols-5 gap-1.5 mb-5">
        <button
          onClick={() => setVista('agenda')}
          className={`btn-3d py-2.5 px-1 rounded-2xl text-[11px] font-bold flex flex-col items-center gap-1 ${
            vista === 'agenda' ? 'btn-3d-navy' : 'btn-3d-cream'
          }`}
        >
          <CalendarDays size={15} />
          <span>Agenda</span>
        </button>
        <button
          onClick={() => {
            setFechaRegistro(fechaAgenda);
            setVista('registrar');
          }}
          className={`btn-3d py-2.5 px-1 rounded-2xl text-[11px] font-bold flex flex-col items-center gap-1 ${
            vista === 'registrar' ? 'btn-3d-sage' : 'btn-3d-cream'
          }`}
        >
          <Plus size={15} />
          <span>Registrar</span>
        </button>
        <button
          onClick={() => {
            setSimEdad(edadActual);
            setSimPeso(pesoActual);
            setVista('calculadora');
          }}
          className={`btn-3d py-2.5 px-1 rounded-2xl text-[11px] font-bold flex flex-col items-center gap-1 ${
            vista === 'calculadora' ? 'btn-3d-gold' : 'btn-3d-cream'
          }`}
        >
          <Calculator size={15} />
          <span>Etapas</span>
        </button>
        <button
          onClick={() => setVista('comparativa')}
          className={`btn-3d py-2.5 px-1 rounded-2xl text-[11px] font-bold flex flex-col items-center gap-1 ${
            vista === 'comparativa' ? 'btn-3d-navy' : 'btn-3d-cream'
          }`}
        >
          <Flame size={15} />
          <span>Historial</span>
        </button>
        <button
          onClick={() => setVista('crecimiento')}
          className={`btn-3d py-2.5 px-1 rounded-2xl text-[11px] font-bold flex flex-col items-center gap-1 ${
            vista === 'crecimiento' ? 'btn-3d-sage' : 'btn-3d-cream'
          }`}
        >
          <TrendingUp size={15} />
          <span>Curva SBP</span>
        </button>
      </nav>

      {/* ========================================== */}
      {/* BANNER DE ALARMA ACTIVA                    */}
      {/* ========================================== */}
      {alertaActual && (
        <div className="mb-5 p-4 rounded-3xl bg-[#fff8e7] border-2 border-[#c79c48] shadow-lg">
          <div className="flex items-center gap-2 font-luxury text-xl font-bold text-[#6e4e16] mb-1">
            <Clock size={18} /> ¡Hora pautada! ({alertaActual.hora12})
          </div>
          <p className="text-xs text-[#5c4928] mb-3">
            <strong>{alertaActual.emoji} {alertaActual.titulo}</strong>: elige si tomó leche ({alertaActual.objetivoLeche} ml) o comió ({alertaActual.objetivoComida} g):
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => guardarRegistro(alertaActual)}
              className="btn-3d btn-3d-navy py-2.5 px-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1"
            >
              <span className="emoji-ico">🍼</span> Leche puntual ({alertaActual.objetivoLeche}ml)
            </button>
            <button
              onClick={() => {
                const slot = alertaActual;
                setAlertaActual(null);
                abrirRegistroDesdeHorario(slot, 'comida', hoyStr);
              }}
              className="btn-3d btn-3d-sage py-2.5 px-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1"
            >
              <span className="emoji-ico">🍲</span> Elegir Comida
            </button>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* VISTA 1: AGENDA CALENDARIO DEL DÍA                                 */}
      {/* ================================================================== */}
      {vista === 'agenda' && (
        <div className="space-y-4">
          <div className="card-vintage rounded-2xl p-3 flex items-center justify-between">
            <button
              onClick={() => cambiarDiaAgenda(-1)}
              className="btn-3d btn-3d-cream p-2 rounded-xl"
              title="Día anterior"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="text-center">
              <p className="text-[10px] uppercase tracking-widest text-[#9c7a3c] font-bold">
                {esHoy ? '📅 Agenda de Hoy' : fechaAgenda === ayerStr ? '📅 Agenda de Ayer' : '📅 Agenda Archivada'}
              </p>
              <input
                type="date"
                value={fechaAgenda}
                onChange={(e) => setFechaAgenda(e.target.value)}
                className="font-luxury text-xl font-bold text-[#2b241d] bg-transparent text-center cursor-pointer focus:outline-none"
              />
            </div>

            <button
              onClick={() => cambiarDiaAgenda(1)}
              className="btn-3d btn-3d-cream p-2 rounded-xl"
              title="Día siguiente"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="card-vintage rounded-3xl p-4 space-y-3">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-[#f4efe4] border border-[#e3d7c3] rounded-2xl p-2.5">
                <p className="text-[11px] font-semibold text-[#6e6254]">🍼 Líquidos</p>
                <p className="text-lg font-bold text-[#2a4461]">
                  {liquidosDia} <span className="text-xs font-normal">/ {metasActivas.metaHidratacionMl}ml</span>
                </p>
              </div>
              <div className="bg-[#f4efe4] border border-[#e3d7c3] rounded-2xl p-2.5">
                <p className="text-[11px] font-semibold text-[#6e6254]">🍲 Comida</p>
                <p className="text-lg font-bold text-[#43614e]">
                  {totalComida} <span className="text-xs font-normal">g</span>
                </p>
              </div>
              <div className="bg-[#f4efe4] border border-[#e3d7c3] rounded-2xl p-2.5">
                <p className="text-[11px] font-semibold text-[#6e6254]">🔥 Calorías</p>
                <p className="text-lg font-bold text-[#8c6a2b]">
                  {caloriasDia} <span className="text-xs font-normal">/ {metasActivas.metaKcal}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <div className="flex justify-between text-[11px] font-bold mb-1">
                  <span className="text-[#8c6a2b]">Energía ({pctKcal}%)</span>
                  <span className="text-[#6e6254]">{caloriasDia} kcal</span>
                </div>
                <div className="h-2 bg-[#ebe2d3] rounded-full overflow-hidden">
                  <div className="h-full bg-[#b89146] rounded-full" style={{ width: `${pctKcal}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] font-bold mb-1">
                  <span className="text-[#2a4461]">Hidratación ({pctLiquidos}%)</span>
                  <span className="text-[#6e6254]">{liquidosDia} ml</span>
                </div>
                <div className="h-2 bg-[#ebe2d3] rounded-full overflow-hidden">
                  <div className="h-full bg-[#3b5b7e] rounded-full" style={{ width: `${pctLiquidos}%` }} />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between border ${
                  comioProteina
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                    : 'bg-orange-50 text-orange-900 border-orange-300'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={15} /> 🥩 Proteína diaria (Carne / Pollo / Hígado):
                </span>
                <span>{comioProteina ? '✓ Lograda' : 'Pendiente'}</span>
              </div>

              <div className="px-3 py-1.5 rounded-xl text-[11px] bg-[#f4efe4] border border-[#e3d7c3] flex justify-between text-[#5c5043]">
                <span>🍼 Leche: <strong>{totalLeche} ml</strong> (ref. ~{metasActivas.lecheSugeridaMl} ml)</span>
                <span>💧 Agua: <strong>{totalAgua} ml</strong></span>
              </div>
            </div>
          </div>

          <div className="card-vintage rounded-2xl p-3 space-y-2 text-[11px]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#5c5043] shrink-0">Cantidad:</span>
              <div className="flex items-center gap-1 flex-wrap justify-end">
                <span className="px-1.5 py-0.5 rounded bg-orange-100 text-orange-900 border border-orange-300 font-semibold">
                  Faltó
                </span>
                <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 font-semibold">
                  Parcial
                </span>
                <span className="px-1.5 py-0.5 rounded bg-sky-100 text-sky-900 border border-sky-300 font-semibold">
                  Casi
                </span>
                <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-900 border border-blue-300 font-semibold">
                  100% Azul
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[#ebe1d1] pt-2">
              <span className="font-bold text-[#5c5043] shrink-0">Exactitud hora:</span>
              <div className="flex items-center gap-1 flex-wrap justify-end">
                <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300 font-semibold">
                  Puntual
                </span>
                <span className="px-1.5 py-0.5 rounded bg-lime-100 text-lime-900 border border-lime-300 font-semibold">
                  ±15m
                </span>
                <span className="px-1.5 py-0.5 rounded bg-orange-100 text-orange-900 border border-orange-300 font-semibold">
                  ±30m
                </span>
                <span className="px-1.5 py-0.5 rounded bg-red-100 text-red-900 border border-red-300 font-semibold">
                  `&gt;`45m / Rojo
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center px-1">
              <h2 className="font-luxury text-xl font-bold text-[#2b241d]">
                Horario ({etiquetaFechaCorta(fechaAgenda)})
              </h2>
              <span className="text-[11px] font-semibold text-[#8c6a2b]">
                Intervalos ~3–3.5h
              </span>
            </div>

            {HORARIO_BASE.map((slot) => {
              const regsSlot = registrosFecha.filter((r) => r.horario_ref === slot.hora);
              const paso = yaPaso(slot.hora);

              const tieneComida = regsSlot.some((r) => r.tipo === 'comida');
              const tieneLeche = regsSlot.some((r) => r.tipo === 'leche');
              const esMixto = tieneComida && tieneLeche;

              let objetivoSlot = slot.objetivoLeche;
              let unidadSlot = 'ml';
              let logrado = 0;

              if (esMixto) {
                objetivoSlot = 100;
                unidadSlot = '%';
                logrado = 100;
              } else if (tieneComida) {
                objetivoSlot = regsSlot[0]?.cantidad_objetivo || slot.objetivoComida;
                unidadSlot = 'g';
                logrado = regsSlot.reduce((acc, r) => acc + (r.cantidad || 0), 0);
              } else if (tieneLeche) {
                objetivoSlot = regsSlot[0]?.cantidad_objetivo || slot.objetivoLeche;
                unidadSlot = 'ml';
                logrado = regsSlot.reduce((acc, r) => acc + (r.cantidad || 0), 0);
              }

              const faltante = Math.max(0, objetivoSlot - logrado);
              const ultimoReg = regsSlot[regsSlot.length - 1];
              const estiloCant = obtenerEstiloCantidad(logrado, objetivoSlot, paso);
              const estiloHora = obtenerEstiloPuntualidad(
                ultimoReg ? ultimoReg.diferencia_minutos : 0,
                regsSlot.length > 0,
                paso
              );

              return (
                <div
                  key={slot.hora}
                  className={`card-vintage rounded-2xl p-3.5 border-l-8 ${estiloCant.bordeCard}`}
                >
                  <div className="flex justify-between items-start gap-2 mb-1.5">
                    <div>
                      <span className="text-xs font-bold text-[#8c6a2b] tracking-wide">
                        {slot.hora12}
                      </span>
                      <h3 className="font-bold text-sm text-[#2b241d]">
                        <span className="emoji-ico mr-1">{slot.emoji}</span>
                        {slot.titulo}
                      </h3>
                    </div>

                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-lg border ${estiloHora.badge}`}>
                      {estiloHora.texto}
                    </span>
                  </div>

                  {regsSlot.length > 0 ? (
                    <div className="space-y-1.5 mb-2.5">
                      {regsSlot.map((r) => (
                        <div
                          key={r.id}
                          className="text-xs bg-[#f6f0e4] px-2.5 py-1.5 rounded-xl flex justify-between items-center gap-2"
                        >
                          <div className="leading-snug">
                            <span className="font-semibold text-[#2e2924]">
                              <span className="emoji-ico">{obtenerEmojiAlimento(r.detalle, r.tipo)}</span>
                              {r.detalle} {r.cantidad > 0 ? `(${r.cantidad} ${r.unidad})` : ''}
                            </span>
                            <span className="text-[#6e6254]">
                              {' '}
                              · Real: <strong>{r.hora_real || slot.hora12}</strong> ({r.cuidador})
                            </span>
                            {r.observacion && (
                              <p className="text-[11px] italic text-[#7a6d5e]">"{r.observacion}"</p>
                            )}
                          </div>
                          <button
                            onClick={() => eliminarRegistro(r.id)}
                            className="text-stone-400 hover:text-red-600 p-1 shrink-0"
                            title="Eliminar"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[#7a6d5e] mb-2">
                      Elegir: <strong>🍼 Leche ({slot.objetivoLeche} ml)</strong> o{' '}
                      <strong>🍲 Comida (~{slot.objetivoComida} g)</strong>
                    </p>
                  )}

                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className={`font-bold px-2 py-0.5 rounded border ${estiloCant.badge}`}>
                        {estiloCant.etiqueta}
                      </span>
                      {regsSlot.length > 0 ? (
                        <span className="font-semibold text-[#4a4036]">
                          {esMixto ? (
                            <strong>Leche + Comida combinados</strong>
                          ) : (
                            <>
                              Logrado: <strong>{logrado}{unidadSlot}</strong>
                              {faltante > 0 && (
                                <span className="text-orange-700"> · Faltó: {faltante}{unidadSlot}</span>
                              )}
                            </>
                          )}
                        </span>
                      ) : (
                        <span className="text-[#7a6d5e]">Sin registrar aún</span>
                      )}
                    </div>

                    <div className="w-full h-2 bg-[#ebe2d3] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${estiloCant.barra}`}
                        style={{ width: `${estiloCant.porcentaje}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-[#ebe1d1] flex justify-end gap-2">
                    <button
                      onClick={() => abrirRegistroDesdeHorario(slot, 'leche', fechaAgenda)}
                      className="btn-3d btn-3d-navy px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1"
                    >
                      <span className="emoji-ico">🍼</span> Leche ({slot.objetivoLeche}ml)
                    </button>
                    <button
                      onClick={() => abrirRegistroDesdeHorario(slot, 'comida', fechaAgenda)}
                      className="btn-3d btn-3d-sage px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1"
                    >
                      <span className="emoji-ico">🍲</span> Comida ({slot.objetivoComida}g)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card-vintage rounded-3xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-luxury text-xl font-bold text-[#2b241d]">
                  ✨ Fuera de Horario y Extras
                </h2>
                <p className="text-xs text-[#6e6254]">
                  Agua entre comidas, tomas adicionales, galletas y pañales
                </p>
              </div>
              <button
                onClick={() => abrirRegistroLibre(fechaAgenda)}
                className="btn-3d btn-3d-gold px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1"
              >
                <Plus size={14} /> Añadir
              </button>
            </div>

            {registrosFueraHorario.length === 0 ? (
              <p className="text-xs text-center text-[#8c7e6d] py-4 bg-[#f6f0e4] rounded-2xl">
                No hay registros fuera del horario pautado en este día.
              </p>
            ) : (
              <div className="space-y-2">
                {registrosFueraHorario.map((reg) => {
                  const estiloCant = obtenerEstiloCantidad(
                    reg.cantidad,
                    reg.cantidad_objetivo || reg.cantidad,
                    true
                  );
                  return (
                    <div
                      key={reg.id}
                      className={`p-3 rounded-2xl bg-[#fffefb] border border-[#e3d7c3] border-l-4 ${estiloCant.bordeCard} flex justify-between items-center gap-2`}
                    >
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-bold bg-[#f3eadb] text-[#6e4e16] px-2 py-0.5 rounded-lg">
                            {reg.hora_real ||
                              new Date(reg.created_at).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                          </span>
                          <span className="font-bold text-xs text-[#2b241d]">
                            <span className="emoji-ico">{obtenerEmojiAlimento(reg.detalle, reg.tipo)}</span>
                            {reg.detalle}
                          </span>
                          {reg.cantidad > 0 && (
                            <span className="text-xs font-bold text-[#2a4461]">
                              ({reg.cantidad} {reg.unidad})
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#7a6d5e] mt-0.5">
                          Por {reg.cuidador} {reg.observacion ? `· "${reg.observacion}"` : ''}
                        </p>
                      </div>
                      <button
                        onClick={() => eliminarRegistro(reg.id)}
                        className="text-stone-400 hover:text-red-600 p-1 shrink-0"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* VISTA 2: REGISTRO CON RECETAS, INGREDIENTES MULTI-SELECCIÓN Y HORA */}
      {/* ================================================================== */}
      {vista === 'registrar' && (
        <div className="card-vintage rounded-3xl p-4 space-y-4">
          {/* Selector de Fecha del Registro */}
          <div
            className={`rounded-2xl p-3 border space-y-2 ${
              esFechaAnteriorRegistro
                ? 'bg-[#fff6df] border-[#d4ab59]'
                : 'bg-[#f6f0e4] border-[#dfd3c0]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#4a4036] flex items-center gap-1.5">
                <CalendarDays size={14} className="text-[#8c6a2b]" /> Día del registro:
              </span>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-lg border ${
                  esFechaAnteriorRegistro
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                }`}
              >
                {etiquetaFechaCorta(fechaRegistro)}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFechaRegistro(ayerStr)}
                className={`btn-3d px-3 py-1.5 rounded-xl text-xs font-bold ${
                  fechaRegistro === ayerStr ? 'btn-3d-gold' : 'btn-3d-cream'
                }`}
              >
                Ayer
              </button>
              <button
                type="button"
                onClick={() => setFechaRegistro(hoyStr)}
                className={`btn-3d px-3 py-1.5 rounded-xl text-xs font-bold ${
                  fechaRegistro === hoyStr ? 'btn-3d-navy' : 'btn-3d-cream'
                }`}
              >
                Hoy
              </button>
              <input
                type="date"
                value={fechaRegistro}
                max={hoyStr}
                onChange={(e) => setFechaRegistro(e.target.value || hoyStr)}
                className="flex-1 p-1.5 bg-white border border-[#cbbba4] rounded-xl text-xs font-bold text-center"
                aria-label="Fecha del registro"
              />
            </div>
          </div>

          {/* Selector de Cuidador con Emojis */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6e6254]">
              Registrado por:
            </span>
            <div className="flex gap-1.5">
              {CUIDADORES.map((c) => (
                <button
                  key={c.nombre}
                  onClick={() => setCuidador(c.nombre)}
                  className={`btn-3d px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 ${
                    cuidador === c.nombre ? 'btn-3d-navy' : 'btn-3d-cream'
                  }`}
                >
                  <span className="emoji-ico">{c.emoji}</span> {c.nombre}
                </button>
              ))}
            </div>
          </div>

          {/* Selector de Bloque Horario */}
          <div>
            <label className="block text-xs font-bold text-[#5c5043] mb-1.5">
              1. ¿A qué bloque horario corresponde?
            </label>
            <div className="flex gap-1.5 overflow-x-auto pb-1.5 scroll-vintage">
              <button
                onClick={() => {
                  setHorarioRef('Libre');
                  const a = ahoraEn12();
                  setHoraInput(a.hora12);
                  setMinutoInput(a.minuto);
                  setPeriodoInput(a.periodo);
                }}
                className={`btn-3d px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${
                  horarioRef === 'Libre' ? 'btn-3d-gold' : 'btn-3d-cream'
                }`}
              >
                ✨ Fuera de horario
              </button>
              {HORARIO_BASE.map((h) => (
                <button
                  key={h.hora}
                  onClick={() => abrirRegistroDesdeHorario(h)}
                  className={`btn-3d px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${
                    horarioRef === h.hora ? 'btn-3d-selected' : 'btn-3d-cream'
                  }`}
                >
                  {h.emoji} {h.hora12}
                </button>
              ))}
            </div>
          </div>

          {/* Control flexible de hora real AM / PM */}
          <div className="bg-[#f6f0e4] border border-[#dfd3c0] rounded-2xl p-3 space-y-2.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-[#4a4036] flex items-center gap-1">
                <Clock size={14} className="text-[#8c6a2b]" /> 2. Hora real en que se dio:
              </label>
              {horarioRef !== 'Libre' && (
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-lg border ${
                    obtenerEstiloPuntualidad(diffActual, true, true).badge
                  }`}
                >
                  {diffActual === 0
                    ? 'A la hora exacta'
                    : diffActual > 0
                    ? `+${diffActual} min después`
                    : `${diffActual} min antes`}
                </span>
              )}
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {[
                { label: '-10m', val: -10 },
                { label: horarioRef !== 'Libre' ? 'En hora' : 'Ahora', val: 0 },
                { label: '+10m', val: 10 },
                { label: '+20m', val: 20 },
                { label: '+30m', val: 30 },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => aplicarDesfaseMinutos(btn.val)}
                  className="btn-3d btn-3d-cream py-1.5 rounded-xl text-[11px] font-bold"
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-center gap-2 pt-1">
              <input
                type="number"
                min="1"
                max="12"
                value={horaInput}
                onChange={(e) => setHoraInput(e.target.value)}
                onBlur={() => {
                  const n = Math.max(1, Math.min(12, parseInt(horaInput, 10) || 12));
                  setHoraInput(pad2(n));
                }}
                className="w-16 p-2 text-center font-bold text-base bg-white border border-[#cbbba4] rounded-xl"
                aria-label="Hora"
              />
              <span className="font-bold text-lg text-[#6e6254]">:</span>
              <input
                type="number"
                min="0"
                max="59"
                value={minutoInput}
                onChange={(e) => setMinutoInput(e.target.value)}
                onBlur={() => {
                  const n = Math.max(0, Math.min(59, parseInt(minutoInput, 10) || 0));
                  setMinutoInput(pad2(n));
                }}
                className="w-16 p-2 text-center font-bold text-base bg-white border border-[#cbbba4] rounded-xl"
                aria-label="Minutos"
              />
              <div className="flex gap-1.5 ml-1">
                {['AM', 'PM'].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriodoInput(p)}
                    className={`btn-3d px-3 py-2 rounded-xl text-xs font-bold ${
                      periodoInput === p ? 'btn-3d-navy' : 'btn-3d-cream'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Pestañas principales de registro con símbolos */}
          <div className="grid grid-cols-4 gap-2">
            <button
              onClick={() => setTab('leche')}
              className={`btn-3d py-2.5 rounded-2xl flex flex-col items-center gap-1 text-xs font-bold ${
                tab === 'leche' ? 'btn-3d-navy' : 'btn-3d-cream'
              }`}
            >
              <span className="emoji-ico text-base">🍼</span>
              <span>Leche</span>
            </button>
            <button
              onClick={() => setTab('comida')}
              className={`btn-3d py-2.5 rounded-2xl flex flex-col items-center gap-1 text-xs font-bold ${
                tab === 'comida' ? 'btn-3d-sage' : 'btn-3d-cream'
              }`}
            >
              <span className="emoji-ico text-base">🍲</span>
              <span>Comida</span>
            </button>
            <button
              onClick={() => setTab('agua')}
              className={`btn-3d py-2.5 rounded-2xl flex flex-col items-center gap-1 text-xs font-bold ${
                tab === 'agua' ? 'btn-3d-navy' : 'btn-3d-cream'
              }`}
            >
              <span className="emoji-ico text-base">💧</span>
              <span>Agua</span>
            </button>
            <button
              onClick={() => setTab('panal')}
              className={`btn-3d py-2.5 rounded-2xl flex flex-col items-center gap-1 text-xs font-bold ${
                tab === 'panal' ? 'btn-3d-gold' : 'btn-3d-cream'
              }`}
            >
              <span className="emoji-ico text-base">🧷</span>
              <span>Pañal</span>
            </button>
          </div>

          {tab !== 'panal' && (
            <div>
              <label className="block text-xs font-bold text-[#5c5043] mb-1.5">
                3. Resultado de la toma:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setEstadoCumplimiento('cumplido')}
                  className={`btn-3d py-2 rounded-xl text-xs font-bold ${
                    estadoCumplimiento === 'cumplido' ? 'btn-3d-sage' : 'btn-3d-cream'
                  }`}
                >
                  ✓ Completo
                </button>
                <button
                  onClick={() => setEstadoCumplimiento('parcial')}
                  className={`btn-3d py-2 rounded-xl text-xs font-bold ${
                    estadoCumplimiento === 'parcial' ? 'btn-3d-selected' : 'btn-3d-cream'
                  }`}
                >
                  ◐ Parcial
                </button>
                <button
                  onClick={() => setEstadoCumplimiento('no_comio')}
                  className={`btn-3d py-2 rounded-xl text-xs font-bold ${
                    estadoCumplimiento === 'no_comio'
                      ? 'bg-red-600 text-white border border-red-800'
                      : 'btn-3d-cream'
                  }`}
                >
                  ✕ No comió
                </button>
              </div>
            </div>
          )}

          {/* SECCIÓN LECHE */}
          {tab === 'leche' && estadoCumplimiento !== 'no_comio' && (
            <div>
              <label className="block text-xs font-bold text-[#5c5043] mb-2">
                🍼 Cantidad real tomada (ml):
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {OPCIONES_ML.map((ml) => (
                  <button
                    key={ml}
                    onClick={() => setMlSeleccionado(ml)}
                    className={`btn-3d px-3 py-2 rounded-xl text-xs font-bold ${
                      mlSeleccionado === ml ? 'btn-3d-selected' : 'btn-3d-cream'
                    }`}
                  >
                    {ml} ml
                  </button>
                ))}
              </div>
              <input
                type="number"
                value={mlSeleccionado}
                onChange={(e) => setMlSeleccionado(e.target.value)}
                className="w-full p-2.5 bg-white border border-[#cbbba4] rounded-xl text-sm font-semibold"
                placeholder="Otra cantidad en ml..."
              />
            </div>
          )}

          {/* SECCIÓN AGUA */}
          {tab === 'agua' && estadoCumplimiento !== 'no_comio' && (
            <div>
              <label className="block text-xs font-bold text-[#5c5043] mb-2">
                💧 Cantidad de agua (ml):
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {OPCIONES_AGUA.map((ml) => (
                  <button
                    key={ml}
                    onClick={() => setAguaSeleccionada(ml)}
                    className={`btn-3d px-3 py-2 rounded-xl text-xs font-bold ${
                      aguaSeleccionada === ml ? 'btn-3d-selected' : 'btn-3d-cream'
                    }`}
                  >
                    {ml} ml
                  </button>
                ))}
              </div>
              <input
                type="number"
                value={aguaSeleccionada}
                onChange={(e) => setAguaSeleccionada(e.target.value)}
                className="w-full p-2.5 bg-white border border-[#cbbba4] rounded-xl text-sm font-semibold"
                placeholder="Otra cantidad en ml..."
              />
            </div>
          )}

          {/* ============================================================== */}
          {/* SECCIÓN COMIDA: RECETAS + EXTRAS O ARMAR POR INGREDIENTES      */}
          {/* ============================================================== */}
          {tab === 'comida' && (
            <div className="space-y-3">
              {/* Selector de los 3 Modos de Comida */}
              <div className="grid grid-cols-3 gap-1.5 bg-[#f4efe4] p-1 rounded-2xl border border-[#e3d7c3]">
                <button
                  type="button"
                  onClick={() => setOrigenMenu('ismael')}
                  className={`py-2 px-1 rounded-xl text-[11px] font-bold transition ${
                    origenMenu === 'ismael' ? 'bg-white text-[#2b241d] shadow-sm' : 'text-[#6e6254]'
                  }`}
                >
                  🍲 Recetas
                </button>
                <button
                  type="button"
                  onClick={() => setOrigenMenu('ingredientes')}
                  className={`py-2 px-1 rounded-xl text-[11px] font-bold transition ${
                    origenMenu === 'ingredientes' ? 'bg-white text-[#2b241d] shadow-sm' : 'text-[#6e6254]'
                  }`}
                >
                  🥗 Ingredientes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOrigenMenu('etapa');
                    if (etapaActual.alimentosSugeridos.length > 0) {
                      setAlimentoSeleccionado({
                        id: 'etapa-0',
                        ...etapaActual.alimentosSugeridos[0],
                        kcal_fija: 0,
                      });
                    }
                  }}
                  className={`py-2 px-1 rounded-xl text-[11px] font-bold transition ${
                    origenMenu === 'etapa' ? 'bg-white text-[#2b241d] shadow-sm' : 'text-[#6e6254]'
                  }`}
                >
                  📖 Guía {edadActual}m
                </button>
              </div>

              {/* MODO A: RECETAS LISTAS DEL MENÚ DE ISMAEL + EXTRAS OPCIONALES */}
              {origenMenu === 'ismael' && (
                <div className="space-y-2.5">
                  <div className="flex gap-1.5 overflow-x-auto pb-1 scroll-vintage">
                    {CATEGORIAS_ORDEN.map((cat) => {
                      const meta = CATEGORIAS_META[cat] || { emoji: '🍽️', corta: cat };
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => cambiarCategoria(cat)}
                          className={`btn-3d px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1 ${
                            categoriaComida === cat ? 'btn-3d-sage' : 'btn-3d-cream'
                          }`}
                        >
                          <span className="emoji-ico">{meta.emoji}</span> {meta.corta}
                        </button>
                      );
                    })}
                  </div>

                  <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1 scroll-vintage">
                    {alimentosCategoriaActual.map((alim) => (
                      <button
                        key={alim.id}
                        type="button"
                        onClick={() => setAlimentoSeleccionado(alim)}
                        className={`w-full p-2.5 rounded-xl text-xs font-semibold border text-left transition flex justify-between items-center gap-2 ${
                          alimentoSeleccionado?.id === alim.id
                            ? 'bg-[#efe3c8] border-[#b89146] text-[#3d2d10]'
                            : 'bg-[#fffefb] border-[#e3d7c3] text-[#4a4036]'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="emoji-ico text-sm">{obtenerEmojiAlimento(alim.nombre, 'comida')}</span>
                          <span>{alim.nombre}</span>
                        </span>
                        {alim.requiere_aceite && (
                          <span className="text-[10px] bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded shrink-0">
                            🫒 aceite
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Botón desplegable para sumar ingredientes extra sobre la receta */}
                  <div className="bg-[#f6f0e4] border border-[#dfd3c0] rounded-2xl p-2.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setMostrarExtrasReceta(!mostrarExtrasReceta)}
                        className="text-xs font-bold text-[#2a4461] flex items-center gap-1.5"
                      >
                        <span>➕ Sumar ingredientes extra a esta receta</span>
                        {ingredientesIds.length > 0 && (
                          <span className="bg-[#2a4461] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                            +{ingredientesIds.length}
                          </span>
                        )}
                      </button>
                      {ingredientesIds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setIngredientesIds([])}
                          className="text-[11px] font-bold text-red-700 flex items-center gap-0.5"
                        >
                          <X size={12} /> Limpiar
                        </button>
                      )}
                    </div>

                    {mostrarExtrasReceta && (
                      <div className="max-h-56 overflow-y-auto pr-1 pt-1 scroll-vintage">
                        {renderGridIngredientes(true)}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* MODO B: ARMAR PLATO LIBRE SELECCIONANDO 1 O MÁS INGREDIENTES */}
              {origenMenu === 'ingredientes' && (
                <div className="space-y-3">
                  <div className="bg-[#f6f0e4] border border-[#dfd3c0] rounded-2xl p-2.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[#5c5043]">
                        Tipo de preparación:
                      </span>
                      {ingredientesIds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setIngredientesIds([])}
                          className="text-[11px] font-bold text-red-700 flex items-center gap-0.5"
                        >
                          <X size={12} /> Limpiar ({ingredientesIds.length})
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {FORMATOS_PLATO.map((fmt) => (
                        <button
                          key={fmt.id}
                          type="button"
                          onClick={() => setFormatoPlato(fmt)}
                          className={`btn-3d py-1.5 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 ${
                            formatoPlato.id === fmt.id ? 'btn-3d-selected' : 'btn-3d-cream'
                          }`}
                        >
                          <span className="emoji-ico">{fmt.emoji}</span> {fmt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="max-h-64 overflow-y-auto pr-1 scroll-vintage">
                    {renderGridIngredientes(false)}
                  </div>
                </div>
              )}

              {/* MODO C: GUÍA POR EDAD */}
              {origenMenu === 'etapa' && (
                <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1 scroll-vintage">
                  {etapaActual.alimentosSugeridos.map((alim, idx) => {
                    const itemObj = { id: `etapa-${idx}`, ...alim, kcal_fija: 0 };
                    return (
                      <button
                        key={itemObj.id}
                        type="button"
                        onClick={() => setAlimentoSeleccionado(itemObj)}
                        className={`w-full p-2.5 rounded-xl text-xs font-semibold border text-left transition flex justify-between items-center gap-2 ${
                          alimentoSeleccionado?.id === itemObj.id
                            ? 'bg-[#efe3c8] border-[#b89146] text-[#3d2d10]'
                            : 'bg-[#fffefb] border-[#e3d7c3] text-[#4a4036]'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="emoji-ico text-sm">{obtenerEmojiAlimento(alim.nombre, 'comida')}</span>
                          <span>{alim.nombre}</span>
                        </span>
                        {alim.es_proteina && (
                          <span className="text-[10px] bg-emerald-100 text-emerald-900 px-1.5 py-0.5 rounded shrink-0">
                            🥩 Proteína
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* VISTA PREVIA EN VIVO DEL PLATO ARMADO (CALORÍAS + NUTRIENTES) */}
              {resumenPlato.valido && (
                <div className="bg-[#fbf6ea] border border-[#dfc89a] rounded-2xl p-3 space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <p className="text-xs font-bold text-[#2b241d] leading-snug">
                      {resumenPlato.detalle}
                    </p>
                    <span className="text-xs font-bold bg-[#fffdf9] border border-[#d6be8e] text-[#8c6a2b] px-2 py-0.5 rounded-lg shrink-0">
                      ~{resumenPlato.calorias} kcal
                    </span>
                  </div>

                  {resumenPlato.nutrientes.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {resumenPlato.nutrientes.map((nut) => (
                        <span
                          key={nut}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            nut === 'Proteína' || nut.includes('Hierro')
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                              : 'bg-white text-[#5c5043] border-[#dfd3c0]'
                          }`}
                        >
                          {nut}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Selector de Gramos */}
              {estadoCumplimiento !== 'no_comio' && resumenPlato.requierePeso && (
                <div>
                  <label className="block text-xs font-bold text-[#5c5043] mb-2">
                    ⚖️ Cantidad pesada comida (gramos · meta ~{etapaActual.porcionComidaG}g):
                  </label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {OPCIONES_GRAMOS.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGramosSeleccionados(g)}
                        className={`btn-3d flex-1 py-2 rounded-xl text-xs font-bold ${
                          gramosSeleccionados === g ? 'btn-3d-selected' : 'btn-3d-cream'
                        }`}
                      >
                        {g}g
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    value={gramosSeleccionados}
                    onChange={(e) => setGramosSeleccionados(e.target.value)}
                    className="w-full p-2.5 bg-white border border-[#cbbba4] rounded-xl text-sm font-semibold"
                    placeholder="Otra cantidad en gramos..."
                  />
                </div>
              )}
            </div>
          )}

          {/* SECCIÓN PAÑAL */}
          {tab === 'panal' && (
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Pipí', emoji: '💧' },
                { label: 'Popó', emoji: '💩' },
                { label: 'Ambos', emoji: '🧷' },
              ].map((opcion) => (
                <button
                  key={opcion.label}
                  onClick={() => setPanalSeleccionado(opcion.label)}
                  className={`btn-3d py-3 rounded-2xl text-sm font-bold flex items-center justify-center gap-1.5 ${
                    panalSeleccionado === opcion.label ? 'btn-3d-selected' : 'btn-3d-cream'
                  }`}
                >
                  <span className="emoji-ico">{opcion.emoji}</span> {opcion.label}
                </button>
              ))}
            </div>
          )}

          <input
            type="text"
            value={observacion}
            onChange={(e) => setObservacion(e.target.value)}
            placeholder="📝 Nota opcional (ej. le encantó la mezcla de verduras...)"
            className="w-full p-2.5 bg-white border border-[#cbbba4] rounded-xl text-xs"
          />

          <button
            onClick={() => guardarRegistro()}
            disabled={guardando}
            className="btn-3d btn-3d-gold w-full py-3.5 rounded-2xl font-bold text-sm tracking-wide"
          >
            {guardando
              ? 'Guardando en la agenda...'
              : `Guardar (${etiquetaFechaCorta(fechaRegistro)}) · ${formatearHora12(horaInput, minutoInput, periodoInput)}`}
          </button>
        </div>
      )}

      {/* ================================================================== */}
      {/* VISTA 3: CALCULADORA DE ETAPAS, ENZIMAS Y PORCIONES                */}
      {/* ================================================================== */}
      {vista === 'calculadora' && (
        <div className="space-y-4">
          <div className="card-vintage p-4 rounded-3xl space-y-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#9c7a3c] font-bold">
                Simulador Interactivo
              </span>
              <h2 className="font-luxury text-2xl font-bold text-[#2b241d]">
                🧮 Calculadora por Edad y Peso
              </h2>
              <p className="text-xs text-[#6e6254]">
                Ajusta los meses o el peso para calcular porciones, líquidos y tolerancia digestiva.
              </p>
            </div>

            <div className="bg-[#f6f0e4] p-3 rounded-2xl border border-[#dfd3c0] space-y-3">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#4a4036]">Edad del bebé:</span>
                  <span className="text-[#2a4461] text-sm">{simEdad} meses</span>
                </div>
                <input
                  type="range"
                  min="6"
                  max="24"
                  value={simEdad}
                  onChange={(e) => setSimEdad(Number(e.target.value))}
                  className="w-full accent-[#8c6a2b] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#7a6d5e] font-semibold">
                  <span>6m (Inicio)</span>
                  <span>8m</span>
                  <span>11m</span>
                  <span>15m</span>
                  <span>24m</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#4a4036]">Peso (kg):</span>
                  <span className="text-[#43614e] text-sm">{simPeso.toFixed(2)} kg</span>
                </div>
                <input
                  type="range"
                  min="5.5"
                  max="16.0"
                  step="0.1"
                  value={simPeso}
                  onChange={(e) => setSimPeso(Number(e.target.value))}
                  className="w-full accent-[#51735d] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#7a6d5e] font-semibold">
                  <span>5.5 kg</span>
                  <span>Mediana {simEdad}m: {simCurva.ref.mediana} kg</span>
                  <span>16 kg</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-[#fbf3e1] p-3 rounded-2xl border border-[#e3cfa3]">
                <p className="text-[11px] font-bold text-[#8c6a2b]">🔥 Energía diaria</p>
                <p className="text-xl font-bold text-[#4a3714]">~{simMetas.metaKcal} kcal</p>
                <p className="text-[10px] text-[#7a6335]">{simMetas.etapa.kcalPorKg} kcal/kg/día</p>
              </div>
              <div className="bg-[#eef4fa] p-3 rounded-2xl border border-[#c7d7e8]">
                <p className="text-[11px] font-bold text-[#2a4461]">💧 Hidratación total</p>
                <p className="text-xl font-bold text-[#1e334a]">~{simMetas.metaHidratacionMl} ml</p>
                <p className="text-[10px] text-[#456282]">
                  Leche ~{simMetas.lecheSugeridaMl}ml + Agua ~{simMetas.aguaSugeridaMl}ml
                </p>
              </div>
              <div className="bg-[#eef6f0] p-3 rounded-2xl border border-[#c4decb]">
                <p className="text-[11px] font-bold text-[#43614e]">🍲 Comida principal</p>
                <p className="text-xl font-bold text-[#253b2d]">~{simMetas.etapa.porcionComidaG} g</p>
                <p className="text-[10px] text-[#4f705b]">Almuerzo y cena</p>
              </div>
              <div className="bg-[#f4efe4] p-3 rounded-2xl border border-[#e3d7c3]">
                <p className="text-[11px] font-bold text-[#5c5043]">🍼 Toma de leche</p>
                <p className="text-xl font-bold text-[#2b241d]">~{simMetas.etapa.tomaLecheMl} ml</p>
                <p className="text-[10px] text-[#6e6254]">Por biberón / toma</p>
              </div>
            </div>

            {(simEdad !== edadActual || simPeso !== pesoActual) && (
              <button
                type="button"
                disabled={guardando}
                onClick={() =>
                  guardarPesoDirecto(
                    simPeso,
                    simEdad,
                    null,
                    `Actualizado desde Calculadora (${simEdad}m · ${simPeso}kg)`
                  )
                }
                className="btn-3d btn-3d-gold w-full py-3 rounded-2xl font-bold text-xs"
              >
                {guardando
                  ? 'Aplicando configuración...'
                  : `Aplicar ${simEdad} meses y ${simPeso.toFixed(2)} kg como perfil activo`}
              </button>
            )}
          </div>

          <div className="card-vintage p-4 rounded-3xl space-y-3">
            <div className="flex items-center gap-2">
              <BookOpen size={18} className="text-[#8c6a2b]" />
              <h3 className="font-luxury text-xl font-bold text-[#2b241d]">
                {simMetas.etapa.titulo}
              </h3>
            </div>

            <div className="bg-[#f6f0e4] p-3 rounded-2xl border border-[#e3d7c3] space-y-1.5 text-xs">
              <p className="font-bold text-[#4a3714]">🥣 Textura recomendada:</p>
              <p className="text-[#4a4036]">{simMetas.etapa.textura}</p>
            </div>

            <div className="bg-[#eef4fa] p-3 rounded-2xl border border-[#c7d7e8] space-y-1.5 text-xs">
              <p className="font-bold text-[#1e334a]">🧬 Digestión y madurez enzimática:</p>
              <p className="text-[#2a4461] leading-relaxed">{simMetas.etapa.enzimas}</p>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-bold text-[#5c5043]">💡 Tips prácticos para esta etapa:</p>
              <ul className="space-y-1.5 text-xs text-[#4a4036]">
                {simMetas.etapa.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2 items-start bg-[#fffefb] p-2 rounded-xl border border-[#ebe1d1]">
                    <span className="text-[#8c6a2b] font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5 pt-1">
              <p className="text-xs font-bold text-[#5c5043]">🍽️ Preparaciones ejemplo:</p>
              <div className="space-y-1">
                {simMetas.etapa.alimentosSugeridos.map((item, i) => (
                  <div
                    key={i}
                    className="text-xs px-3 py-2 rounded-xl bg-[#f4efe4] border border-[#e3d7c3] flex justify-between items-center gap-2"
                  >
                    <span className="font-medium text-[#2b241d]">
                      <span className="emoji-ico">{obtenerEmojiAlimento(item.nombre, 'comida')}</span>
                      {item.nombre}
                    </span>
                    {item.es_proteina && (
                      <span className="text-[10px] font-bold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded shrink-0">
                        🥩 Proteína
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* VISTA 4: HISTORIAL COMPARATIVO DÍA POR DÍA                         */}
      {/* ================================================================== */}
      {vista === 'comparativa' && (
        <div className="space-y-3">
          <div className="card-vintage p-3 rounded-2xl text-xs text-[#4a4036]">
            <strong>Metas actuales ({pesoActual} kg · {edadActual}m):</strong> ~{metasActivas.metaKcal} kcal/día · ~{metasActivas.metaHidratacionMl} ml líquidos/día · 1 proteína diaria.
          </div>

          {resumenDias.length === 0 ? (
            <p className="text-center text-sm text-[#7a6d5e] py-8">
              Aún no hay historial acumulado para comparar.
            </p>
          ) : (
            resumenDias.map((d) => {
              const cumplioKcal = d.total_calorias >= metasActivas.metaKcal * 0.85;
              const cumplioLiq = d.total_liquidos_ml >= metasActivas.metaHidratacionMl * 0.85;
              return (
                <div key={d.dia} className="card-vintage p-4 rounded-3xl space-y-2.5">
                  <div className="flex justify-between items-center border-b pb-2 border-[#e6dccb]">
                    <button
                      onClick={() => {
                        setFechaAgenda(d.dia);
                        setVista('agenda');
                      }}
                      className="font-luxury text-lg font-bold text-[#2a4461] underline decoration-[#c7b393]"
                      title="Ver agenda de este día"
                    >
                      📅 {d.dia}
                    </button>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-lg border ${
                        d.proteina_cumplida
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                          : 'bg-orange-100 text-orange-900 border-orange-300'
                      }`}
                    >
                      {d.proteina_cumplida ? '🥩 Proteína OK' : 'Sin proteína'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div
                      className={`p-2 rounded-xl border ${
                        cumplioKcal
                          ? 'bg-blue-50 border-blue-200 text-blue-900'
                          : 'bg-orange-50 border-orange-200 text-orange-900'
                      }`}
                    >
                      <p className="text-[10px] opacity-80">🔥 Calorías</p>
                      <p className="text-sm font-bold">{d.total_calorias} kcal</p>
                    </div>
                    <div
                      className={`p-2 rounded-xl border ${
                        cumplioLiq
                          ? 'bg-blue-50 border-blue-200 text-blue-900'
                          : 'bg-amber-50 border-amber-200 text-amber-900'
                      }`}
                    >
                      <p className="text-[10px] opacity-80">🍼 Líquidos</p>
                      <p className="text-sm font-bold">{d.total_liquidos_ml} ml</p>
                    </div>
                    <div className="p-2 rounded-xl bg-[#f4efe4] border border-[#e3d7c3]">
                      <p className="text-[10px] text-[#6e6254]">🍲 Comida</p>
                      <p className="text-sm font-bold text-[#2b241d]">{d.total_comida_g} g</p>
                    </div>
                  </div>

                  <div className="flex gap-3 text-[11px] font-bold">
                    <span className="text-emerald-800">✓ Cumplidas: {d.tomas_cumplidas}</span>
                    <span className="text-amber-800">◐ Parciales: {d.tomas_parciales}</span>
                    <span className="text-red-700">✕ No comió: {d.tomas_rechazadas}</span>
                  </div>

                  {d.comidas_del_dia && (
                    <p className="text-[11px] text-[#4a4036] bg-[#f6f0e4] p-2.5 rounded-xl leading-relaxed">
                      <strong>Alimentos:</strong> {d.comidas_del_dia}
                    </p>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* ================================================================== */}
      {/* VISTA 5: DESARROLLO Y CURVA SBP / OMS                              */}
      {/* ================================================================== */}
      {vista === 'crecimiento' && (
        <div className="space-y-4">
          <div className="card-vintage p-4 rounded-3xl">
            <h2 className="font-luxury text-xl font-bold text-[#2b241d] mb-1 flex items-center gap-1.5">
              <TrendingUp size={18} className="text-[#8c6a2b]" /> Curva Peso-Edad (SBP / OMS)
            </h2>
            <p className="text-xs text-[#6e6254] mb-3">
              Evaluación para <strong>{analisisSBP.mesClave} meses</strong> con peso actual de{' '}
              <strong>{pesoActual} kg</strong>:
            </p>

            <div className={`p-2.5 rounded-xl border text-xs font-bold text-center mb-4 ${analisisSBP.color}`}>
              {analisisSBP.estado}
            </div>

            <div className="mb-2">
              <div className="relative h-4 rounded-full bg-gradient-to-r from-orange-300 via-emerald-300 to-amber-300 border border-[#cbbba4]">
                <div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 bg-[#2a4461] border-2 border-white rounded-full shadow"
                  style={{ left: `${analisisSBP.porcentaje}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-[#5c5043] mt-1.5 font-semibold">
                <span>Mín (-2 DE): {analisisSBP.ref.min} kg</span>
                <span className="text-emerald-800 font-bold">Mediana: {analisisSBP.ref.mediana} kg</span>
                <span>Máx (+2 DE): {analisisSBP.ref.max} kg</span>
              </div>
            </div>
          </div>

          <form onSubmit={guardarPesoForm} className="card-vintage p-4 rounded-3xl space-y-3">
            <h2 className="font-luxury text-xl font-bold text-[#2b241d] flex items-center gap-1.5">
              <Scale size={18} className="text-[#8c6a2b]" /> Nuevo Control de Crecimiento
            </h2>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-[#5c5043] mb-1">Peso (kg)</label>
                <input
                  type="number"
                  step="0.05"
                  min="4"
                  max="20"
                  value={nuevoPeso}
                  onChange={(e) => setNuevoPeso(e.target.value)}
                  className="w-full p-2 bg-white border border-[#cbbba4] rounded-xl text-sm font-bold"
                  required
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#5c5043] mb-1">Talla (cm)</label>
                <input
                  type="number"
                  step="0.5"
                  min="50"
                  max="110"
                  value={nuevaTalla}
                  onChange={(e) => setNuevaTalla(e.target.value)}
                  className="w-full p-2 bg-white border border-[#cbbba4] rounded-xl text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#5c5043] mb-1">Edad (meses)</label>
                <input
                  type="number"
                  min="6"
                  max="24"
                  value={nuevaEdad}
                  onChange={(e) => setNuevaEdad(e.target.value)}
                  className="w-full p-2 bg-white border border-[#cbbba4] rounded-xl text-sm font-bold"
                  required
                />
              </div>
            </div>
            <input
              type="text"
              value={notaPeso}
              onChange={(e) => setNotaPeso(e.target.value)}
              placeholder="📝 Nota del pediatra (opcional)..."
              className="w-full p-2.5 bg-white border border-[#cbbba4] rounded-xl text-xs"
            />
            <button
              type="submit"
              disabled={guardando}
              className="btn-3d btn-3d-navy w-full py-3 rounded-2xl font-bold text-xs"
            >
              {guardando ? 'Actualizando...' : 'Guardar y Recalcular Etapas y Metas'}
            </button>
          </form>

          {historialPeso.length > 0 && (
            <div className="card-vintage p-4 rounded-3xl">
              <h3 className="text-xs font-bold text-[#6e6254] uppercase mb-2">Historial de Desarrollo</h3>
              <div className="space-y-1.5">
                {historialPeso.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center text-xs py-1.5 border-b last:border-0 border-[#e6dccb]"
                  >
                    <div>
                      <span className="text-[#4a4036] font-semibold">
                        {new Date(item.created_at).toLocaleDateString()} ({item.edad_meses}m)
                      </span>
                      {item.notas && <p className="text-[10px] text-[#7a6d5e]">{item.notas}</p>}
                    </div>
                    <span className="font-bold text-[#2a4461]">
                      {item.peso_kg} kg {item.talla_cm ? `· ${item.talla_cm} cm` : ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}