import { BRAND_ASSETS } from './assets';
import type { NutritionRow, PrepMethod, Product } from '../types';

const PAO_DE_ALHO_PREP: PrepMethod[] = [
  {
    icon: 'outdoor_grill',
    title: { pt: 'Na Brasa', es: 'A las Brasas' },
    text: {
      pt: 'Coloque os pães na grelha com o corte virado para baixo por 1 minuto para selar. Depois, vire e asse por 2 a 3 minutos, finalizando com uma rápida dourada no recheio.',
      es: 'Coloque los panes en la parrilla con el corte hacia abajo durante 1 minuto para sellar. Luego gire y ase por 2 a 3 minutos, finalizando con un rápido dorado en el relleno.',
    },
  },
  {
    icon: 'grill',
    title: { pt: 'No Grill', es: 'En el Grill' },
    text: {
      pt: 'Preaqueça o grill e disponha os pães com o recheio voltado para cima. Asse por cerca de 5 minutos ou até ficarem dourados e crocantes.',
      es: 'Precaliente el grill y coloque los panes con el relleno hacia arriba. Ase por unos 5 minutos o hasta que estén dorados y crujientes.',
    },
  },
  {
    icon: 'oven',
    title: { pt: 'No Forno', es: 'En el Horno' },
    text: {
      pt: 'Leve ao forno médio preaquecido a 200°C por aproximadamente 5 minutos, até o creme de alho borbulhar e a casca ficar crocante.',
      es: 'Lleve al horno medio precalentado a 200°C por aproximadamente 5 minutos, hasta que la crema de ajo burbujee y la corteza quede crujiente.',
    },
  },
  {
    icon: 'airfryer',
    title: { pt: 'Na Air Fryer', es: 'En Air Fryer' },
    text: {
      pt: 'Aqueça a 200°C e asse de 5 a 7 minutos, garantindo crocância uniforme por fora e cremosidade por dentro.',
      es: 'Caliente a 200°C y ase de 5 a 7 minutos, logrando una textura crujiente uniforme por fuera y cremosidad por dentro.',
    },
  },
];

const PIZZA_PREP: PrepMethod[] = [
  {
    icon: 'oven',
    title: { pt: 'No Forno', es: 'En el Horno' },
    text: {
      pt: 'Preaqueça o forno a 200°C por 10 minutos. Monte a pizza com o recheio de sua preferência e asse por 5 a 8 minutos até o queijo derreter e a borda dourar.',
      es: 'Precaliente el horno a 200°C durante 10 minutos. Arme la pizza con su relleno favorito y hornee de 5 a 8 minutos hasta que el queso se derrita y el borde se dore.',
    },
  },
  {
    icon: 'airfryer',
    title: { pt: 'Na Air Fryer', es: 'En Air Fryer' },
    text: {
      pt: 'Recheie a massa e leve à Air Fryer preaquecida a 180°C por 4 a 6 minutos até ficar crocante.',
      es: 'Rellene la masa y llévela a la Air Fryer precalentada a 180°C durante 4 a 6 minutos hasta que quede crujiente.',
    },
  },
  {
    icon: 'skillet',
    title: { pt: 'Na Frigideira', es: 'En Sartén' },
    text: {
      pt: 'Disponha a massa recheada em uma frigideira antiaderente grande, tampe e aqueça em fogo baixo por cerca de 5 minutos.',
      es: 'Coloque la masa rellena en una sartén antiadherente grande, tape y caliente a fuego bajo por unos 5 minutos.',
    },
  },
];

const makePaoNutrition = (overrides?: Partial<Record<number, [string, string, string]>>): NutritionRow[] => {
  const base: NutritionRow[] = [
    { label: { pt: 'Valor energético (kcal)', es: 'Valor energético (kcal)' }, per100g: '243', per40g: '97', dailyValue: '5%' },
    { label: { pt: 'Carboidratos (g)', es: 'Carbohidratos (g)' }, per100g: '38', per40g: '15', dailyValue: '5%' },
    { label: { pt: 'Açúcares totais (g)', es: 'Azúcares totales (g)' }, per100g: '1,5', per40g: '0,6', dailyValue: '—' },
    { label: { pt: 'Açúcares adicionados (g)', es: 'Azúcares añadidos (g)' }, per100g: '0,8', per40g: '0,3', dailyValue: '1%' },
    { label: { pt: 'Proteínas (g)', es: 'Proteínas (g)' }, per100g: '4,8', per40g: '1,9', dailyValue: '4%' },
    { label: { pt: 'Gorduras totais (g)', es: 'Grasas totales (g)' }, per100g: '7,5', per40g: '3,0', dailyValue: '5%' },
    { label: { pt: 'Gorduras saturadas (g)', es: 'Grasas saturadas (g)' }, per100g: '3,0', per40g: '1,2', dailyValue: '6%' },
    { label: { pt: 'Gorduras trans (g)', es: 'Grasas trans (g)' }, per100g: '0', per40g: '0', dailyValue: '0%' },
    { label: { pt: 'Fibras alimentares (g)', es: 'Fibra alimentaria (g)' }, per100g: '1,3', per40g: '0,5', dailyValue: '2%' },
    { label: { pt: 'Sódio (mg)', es: 'Sodio (mg)' }, per100g: '590', per40g: '236', dailyValue: '12%' },
  ];
  if (!overrides) return base;
  return base.map((row, idx) => {
    const ov = overrides[idx];
    return ov ? { ...row, per100g: ov[0], per40g: ov[1], dailyValue: ov[2] } : row;
  });
};

const PIZZA_NUTRITION: NutritionRow[] = [
  { label: { pt: 'Valor energético (kcal)', es: 'Valor energético (kcal)' }, per100g: '251', per40g: '101', dailyValue: '5%' },
  { label: { pt: 'Carboidratos (g)', es: 'Carbohidratos (g)' }, per100g: '46', per40g: '18', dailyValue: '6%' },
  { label: { pt: 'Açúcares totais (g)', es: 'Azúcares totales (g)' }, per100g: '2,5', per40g: '1,0', dailyValue: '—' },
  { label: { pt: 'Açúcares adicionados (g)', es: 'Azúcares añadidos (g)' }, per100g: '1,2', per40g: '0,5', dailyValue: '1%' },
  { label: { pt: 'Proteínas (g)', es: 'Proteínas (g)' }, per100g: '8,1', per40g: '3,3', dailyValue: '7%' },
  { label: { pt: 'Gorduras totais (g)', es: 'Grasas totales (g)' }, per100g: '4,1', per40g: '1,6', dailyValue: '2%' },
  { label: { pt: 'Gorduras saturadas (g)', es: 'Grasas saturadas (g)' }, per100g: '1,2', per40g: '0,5', dailyValue: '2%' },
  { label: { pt: 'Gorduras trans (g)', es: 'Grasas trans (g)' }, per100g: '0', per40g: '0', dailyValue: '1%' },
  { label: { pt: 'Fibras alimentares (g)', es: 'Fibra alimentaria (g)' }, per100g: '1,9', per40g: '0,7', dailyValue: '3%' },
  { label: { pt: 'Sódio (mg)', es: 'Sodio (mg)' }, per100g: '318', per40g: '127', dailyValue: '6%' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'tradicional',
    category: 'pao',
    packagingImage: BRAND_ASSETS.packTradicional,
    lifestyleImage: BRAND_ASSETS.lifestyleTradicional,
    imageAlt: {
      pt: 'Embalagem Pão de Alho Tradicional com Queijo Alho Pan 400g',
      es: 'Envase Pan de Ajo Tradicional con Queso Alho Pan 400g',
    },
    eyebrow: {
      pt: 'Linha Pão de Alho · 400g (5 unid.)',
      es: 'Línea Pan de Ajo · 400g (5 unid.)',
    },
    title: {
      pt: 'Pão de Alho Tradicional',
      es: 'Pan de Ajo Tradicional',
    },
    shortDesc: {
      pt: 'O clássico irresistível com queijo: cremosidade extrema com 100% de alho natural.',
      es: 'El clásico irresistible con queso: cremosidad extrema con 100% de ajo natural.',
    },
    fullDesc: {
      pt: 'Nosso campeão de vendas une o sabor autêntico do alho com uma camada generosa de queijo derretido. Com textura macia por dentro e crocante por fora, é o acompanhamento indispensável para o seu churrasco ou lanche rápido.',
      es: 'Nuestro éxito de ventas une el sabor auténtico del ajo con una generosa capa de queso derretido. Con textura suave por dentro y crujiente por fuera, es el acompañamiento indispensable para su asado o comida rápida.',
    },
    serving: {
      pt: 'Porções por embalagem: 10 · Porção: 40g (1/2 unid.)',
      es: 'Porciones por envase: 10 · Porción: 40g (1/2 unid.)',
    },
    prep: PAO_DE_ALHO_PREP,
    nutrition: makePaoNutrition(),
  },
  {
    id: 'bacon',
    category: 'pao',
    packagingImage: BRAND_ASSETS.packBacon,
    lifestyleImage: BRAND_ASSETS.lifestyleBacon,
    imageAlt: {
      pt: 'Embalagem Pão de Alho Bacon Alho Pan 400g',
      es: 'Envase Pan de Ajo Tocino Alho Pan 400g',
    },
    eyebrow: {
      pt: 'Linha Pão de Alho · 400g (5 unid.)',
      es: 'Línea Pan de Ajo · 400g (5 unid.)',
    },
    title: {
      pt: 'Pão de Alho Bacon',
      es: 'Pan de Ajo Bacon',
    },
    shortDesc: {
      pt: 'O encontro perfeito entre o creme de alho natural e pedaços de bacon de verdade.',
      es: 'El encuentro perfecto entre la crema de ajo natural y trozos reales de tocino.',
    },
    fullDesc: {
      pt: 'O encontro perfeito entre nosso creme de alho natural e pedaços selecionados de bacon de verdade. Textura macia por dentro e crocante por fora para elevar qualquer churrasco.',
      es: 'El encuentro perfecto entre nuestra crema de ajo natural y trozos seleccionados de tocino real. Textura suave por dentro y crujiente por fuera para realzar cualquier asado.',
    },
    serving: {
      pt: 'Porções por embalagem: 10 · Porção: 40g (1/2 unid.)',
      es: 'Porciones por envase: 10 · Porción: 40g (1/2 unid.)',
    },
    prep: PAO_DE_ALHO_PREP,
    nutrition: makePaoNutrition({
      4: ['4,9', '1,9', '4%'],
      5: ['7,4', '3,0', '5%'],
      8: ['1,4', '0,5', '2%'],
      9: ['592', '237', '12%'],
    }),
  },
  {
    id: 'picante',
    category: 'pao',
    packagingImage: BRAND_ASSETS.packPicante,
    lifestyleImage: BRAND_ASSETS.lifestylePicante,
    imageAlt: {
      pt: 'Embalagem Pão de Alho Picante Alho Pan 400g',
      es: 'Envase Pan de Ajo Picante Alho Pan 400g',
    },
    eyebrow: {
      pt: 'Linha Pão de Alho · 400g (5 unid.)',
      es: 'Línea Pan de Ajo · 400g (5 unid.)',
    },
    title: {
      pt: 'Pão de Alho Picante',
      es: 'Pan de Ajo Picante',
    },
    shortDesc: {
      pt: 'Para quem busca intensidade e um toque de pimenta na medida certa.',
      es: 'Para quienes buscan intensidad y un toque de pimienta en la medida justa.',
    },
    fullDesc: {
      pt: 'Uma explosão de sabor para paladares ousados. Combinamos nosso tradicional creme de alho com pimenta para trazer um sabor marcante, garantindo uma experiência diferenciada a cada mordida.',
      es: 'Una explosión de sabor para paladares audaces. Combinamos nuestra tradicional crema de ajo con pimienta para brindar un sabor distintivo, garantizando una experiencia única en cada bocado.',
    },
    serving: {
      pt: 'Porções por embalagem: 10 · Porção: 40g (1/2 unid.)',
      es: 'Porciones por envase: 10 · Porción: 40g (1/2 unid.)',
    },
    prep: PAO_DE_ALHO_PREP,
    nutrition: makePaoNutrition(),
  },
  {
    id: 'pizza-150',
    category: 'pizza',
    packagingImage: BRAND_ASSETS.packPizza150,
    lifestyleImage: BRAND_ASSETS.lifestylePizza,
    imageAlt: {
      pt: 'Embalagem Massa Pré-Assada para Pizza 150g Alho Pan',
      es: 'Envase Masa Prehorneada para Pizza 150g Alho Pan',
    },
    eyebrow: {
      pt: 'Linha Massas Pré-Assadas · 150g',
      es: 'Línea Masas Prehorneadas · 150g',
    },
    title: {
      pt: 'Massa de Pizza Pré-Assada 150g',
      es: 'Masa de Pizza Prehorneada 150g',
    },
    shortDesc: {
      pt: 'Massa de tamanho ideal para sua pizza individual.',
      es: 'Masa de tamaño ideal para su pizza individual.',
    },
    fullDesc: {
      pt: 'Nossa massa de 150g é a escolha perfeita para um lanche rápido ou uma pizza individual. Pré-assada para garantir rapidez, fica com a borda crocante e o centro no ponto certo. Basta rechear e levar ao forno por poucos minutos.',
      es: 'Nuestra masa de 150g es la elección perfecta para una comida rápida o una pizza individual. Prehorneada para garantizar rapidez, queda con el borde crujiente y el centro en su punto justo.',
    },
    serving: {
      pt: 'Porções por embalagem: Cerca de 4 · Porção: 40g (2 fatias)',
      es: 'Porciones por envase: Aprox. 4 · Porción: 40g (2 rebanadas)',
    },
    prep: PIZZA_PREP,
    nutrition: PIZZA_NUTRITION,
  },
  {
    id: 'pizza-250',
    category: 'pizza',
    packagingImage: BRAND_ASSETS.packPizza250,
    lifestyleImage: BRAND_ASSETS.lifestylePizza,
    imageAlt: {
      pt: 'Embalagem Massa Pré-Assada para Pizza 250g Alho Pan',
      es: 'Envase Masa Prehorneada para Pizza 250g Alho Pan',
    },
    eyebrow: {
      pt: 'Linha Massas Pré-Assadas · 250g',
      es: 'Línea Masas Prehorneadas · 250g',
    },
    title: {
      pt: 'Massa de Pizza Pré-Assada 250g',
      es: 'Masa de Pizza Prehorneada 250g',
    },
    shortDesc: {
      pt: 'Massa de tamanho médio padrão, crocante e pronta para o seu melhor recheio.',
      es: 'Masa de tamaño mediano estándar, crujiente y lista para su mejor relleno.',
    },
    fullDesc: {
      pt: 'Com 250g, esta massa é ideal para quem quer preparar uma pizza caprichada em casa. Pré-assada para garantir rapidez, fica com a borda crocante e o centro no ponto certo. Basta rechear e levar ao forno por poucos minutos.',
      es: 'Con 250g, esta masa es ideal para quienes desean preparar una pizza generosa en casa. Prehorneada para garantizar rapidez, queda con el borde crujiente y el centro en su punto justo.',
    },
    serving: {
      pt: 'Porções por embalagem: Cerca de 6 · Porção: 40g (2 fatias)',
      es: 'Porciones por envase: Aprox. 6 · Porción: 40g (2 rebanadas)',
    },
    prep: PIZZA_PREP,
    nutrition: PIZZA_NUTRITION,
  },
];

export const REGIONS = [
  {
    title: { pt: 'Região Metropolitana', es: 'Región Metropolitana' },
    cities: 'Porto Alegre, Gravataí, São Leopoldo, Sapucaia do Sul e Eldorado do Sul.',
    citiesEs: 'Porto Alegre, Gravataí, São Leopoldo, Sapucaia do Sul y Eldorado do Sul.',
  },
  {
    title: { pt: 'Serra Gaúcha', es: 'Serra Gaúcha' },
    cities: 'Nova Prata, Encantado e Lajeado.',
    citiesEs: 'Nova Prata, Encantado y Lajeado.',
  },
  {
    title: { pt: 'Região Central', es: 'Región Central' },
    cities: 'Santa Maria e Candelária.',
    citiesEs: 'Santa Maria y Candelaria.',
  },
  {
    title: { pt: 'Outras Regiões', es: 'Otras Regiones' },
    cities: 'Camaquã e Planalto.',
    citiesEs: 'Camaquã y Planalto.',
  },
];
