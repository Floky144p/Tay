import { useEffect, useRef, useState, type PointerEventHandler, type ReactNode } from 'react';

type Screen = 'home' | 'recipes' | 'cook' | 'result' | 'progress' | 'shop' | 'customize' | 'decor' | 'missions' | 'achievements' | 'secrets' | 'album' | 'garden' | 'free' | 'settings' | 'gift' | 'restaurant';
type MiniGame = 'gather' | 'crack' | 'pour' | 'mix' | 'bake' | 'decorate' | 'serve' | 'chop' | 'flip' | 'knead' | 'season';
type RecipeStep = { title: string; instruction: string; type: MiniGame; items?: string[]; success?: string };
type Recipe = { id: string; name: string; category: string; difficulty: string; time: string; description: string; ingredients: string[]; steps: RecipeStep[]; color: string; reward: number };
type SaveData = {
  version: number; introSeen: boolean; level: number; xp: number; coins: number; hearts: number;
  completedRecipes: string[]; starsByRecipe: Record<string, number>; achievements: string[]; secrets: string[];
  decorTheme: string; ownedDecor: string[]; hair: string; apron: string; eye: string;
  settings: { music: number; effects: number; ambience: number; reducedMotion: boolean };
  daily: { date: string; recipes: number; sweets: number; perfect: number; customers: number };
  favorites: string[]; albumNotes: { name: string; dataUrl: string }[]; gardenFlowers: number; restaurantLevel: number;
};

const recipes: Recipe[] = [
  { id: 'bolo-morango', name: 'Bolo de Morango da Tayara', category: 'Doces', difficulty: 'Fofinho', time: '5–7 min', description: 'Camadas macias, chantilly delicado e morangos fresquinhos.', ingredients: ['Farinha', 'Ovos', 'Leite', 'Açúcar', 'Morangos'], color: '#f49ab0', reward: 120, steps: [
    { title: 'Separe os ingredientes', instruction: 'Toque nos ingredientes para colocá-los na bancada.', type: 'gather', items: ['Farinha', 'Ovos', 'Leite', 'Açúcar'], success: 'Tudo separado! Sua bancada está pronta.' },
    { title: 'Quebre os ovos', instruction: 'Toque nos ovos três vezes para quebrá-los na tigela.', type: 'crack', success: 'Ovos quebradinhos, sem cascas na massa!' },
    { title: 'Adicione os líquidos', instruction: 'Segure o botão para despejar o leite e a essência.', type: 'pour', success: 'Os ingredientes líquidos entraram na medida.' },
    { title: 'Misture a massa', instruction: 'Faça movimentos circulares ou toque em “Mexer” até ficar homogênea.', type: 'mix', success: 'Uma massa lisinha e cremosa!' },
    { title: 'Asse com carinho', instruction: 'Acompanhe o forno e retire o bolo quando estiver douradinho.', type: 'bake', success: 'O bolo cresceu e ficou dourado!' },
    { title: 'Decore o bolo', instruction: 'Escolha coberturas e coloque pelo menos três enfeites.', type: 'decorate', items: ['Chantilly', 'Morango', 'Calda', 'Coração'], success: 'Que obra de arte deliciosa!' },
    { title: 'Sirva a Tayara', instruction: 'Toque no prato para apresentar a receita pronta.', type: 'serve', success: 'Um bolo feito com amor!' },
  ] },
  { id: 'cupcake-chocolate', name: 'Cupcake de Chocolate', category: 'Doces', difficulty: 'Fácil', time: '4–6 min', description: 'Bolinho fofo com cobertura de chocolate e confeitos.', ingredients: ['Cacau', 'Farinha', 'Leite', 'Ovo', 'Confeitos'], color: '#b98372', reward: 100, steps: [
    { title: 'Escolha os ingredientes', instruction: 'Toque nos quatro ingredientes certos.', type: 'gather', items: ['Cacau', 'Farinha', 'Leite', 'Ovo'] },
    { title: 'Despeje na tigela', instruction: 'Segure para colocar os ingredientes secos e o leite.', type: 'pour' },
    { title: 'Misture a massa', instruction: 'Mexa até a mistura ficar brilhante.', type: 'mix' },
    { title: 'Asse os cupcakes', instruction: 'Toque para colocar as forminhas no forno e assar.', type: 'bake' },
    { title: 'Finalize a cobertura', instruction: 'Escolha três detalhes para deixar cada cupcake especial.', type: 'decorate', items: ['Chocolate', 'Baunilha', 'Confeitos', 'Cereja'] },
    { title: 'Sirva', instruction: 'Entregue os cupcakes fresquinhos.', type: 'serve' },
  ] },
  { id: 'panquecas', name: 'Panquecas Americanas', category: 'Café da manhã', difficulty: 'Fácil', time: '4 min', description: 'Pilha fofinha com manteiga derretida e frutas.', ingredients: ['Farinha', 'Leite', 'Ovo', 'Manteiga', 'Mel'], color: '#e6b86e', reward: 90, steps: [
    { title: 'Separe tudo', instruction: 'Toque nos ingredientes para reunir a receita.', type: 'gather', items: ['Farinha', 'Leite', 'Ovo', 'Manteiga'] },
    { title: 'Misture a massa', instruction: 'Mexa em círculos para incorporar tudo.', type: 'mix' },
    { title: 'Vire as panquecas', instruction: 'Toque em “Virar” quando a superfície estiver cheia de bolhinhas.', type: 'flip' },
    { title: 'Finalize com mel', instruction: 'Escolha os acompanhamentos da sua pilha.', type: 'decorate', items: ['Mel', 'Morango', 'Manteiga', 'Mirtilo'] },
    { title: 'Sirva quentinho', instruction: 'Entregue o prato para quem está esperando.', type: 'serve' },
  ] },
  { id: 'brigadeiro', name: 'Brigadeiro de Amor', category: 'Doces', difficulty: 'Fácil', time: '4 min', description: 'Docinhos brasileiros com granulado crocante.', ingredients: ['Leite condensado', 'Chocolate', 'Manteiga', 'Granulado'], color: '#9c705d', reward: 100, steps: [
    { title: 'Separe os ingredientes', instruction: 'Toque nos ingredientes para colocá-los na panela.', type: 'gather', items: ['Leite condensado', 'Chocolate', 'Manteiga'] },
    { title: 'Despeje na panela', instruction: 'Segure para colocar a mistura na panela.', type: 'pour' },
    { title: 'Mexa sem parar', instruction: 'Mexa até o brigadeiro desgrudar do fundo.', type: 'mix' },
    { title: 'Enrole os docinhos', instruction: 'Toque para formar três bolinhas delicadas.', type: 'knead' },
    { title: 'Passe no granulado', instruction: 'Escolha os acabamentos dos brigadeiros.', type: 'decorate', items: ['Granulado', 'Coco', 'Açúcar', 'Coração'] },
    { title: 'Sirva', instruction: 'Coloque os docinhos na bandeja.', type: 'serve' },
  ] },
  { id: 'waffle', name: 'Waffle de Mel', category: 'Café da manhã', difficulty: 'Fácil', time: '4 min', description: 'Waffle dourado com mel escorrendo pelos quadradinhos.', ingredients: ['Farinha', 'Leite', 'Ovo', 'Mel', 'Frutas'], color: '#d9a65e', reward: 90, steps: [
    { title: 'Separe os ingredientes', instruction: 'Toque nos itens necessários.', type: 'gather', items: ['Farinha', 'Leite', 'Ovo', 'Manteiga'] },
    { title: 'Misture a massa', instruction: 'Mexa até ficar sem gruminhos.', type: 'mix' },
    { title: 'Prepare na máquina', instruction: 'Aguarde o waffle dourar e crescer.', type: 'bake' },
    { title: 'Adicione os toppings', instruction: 'Escolha três coberturas.', type: 'decorate', items: ['Mel', 'Morango', 'Creme', 'Mirtilo'] },
    { title: 'Sirva', instruction: 'Leve o waffle à mesa.', type: 'serve' },
  ] },
  { id: 'pizza', name: 'Pizza do Casal', category: 'Salgados', difficulty: 'Médio', time: '6 min', description: 'Massa artesanal com queijo derretido e manjericão.', ingredients: ['Farinha', 'Tomate', 'Queijo', 'Manjericão', 'Azeitona'], color: '#e58b72', reward: 130, steps: [
    { title: 'Separe os ingredientes', instruction: 'Toque nos ingredientes da pizza.', type: 'gather', items: ['Farinha', 'Tomate', 'Queijo', 'Manjericão'] },
    { title: 'Corte os ingredientes', instruction: 'Faça cortes com o dedo ou toque em “Cortar”.', type: 'chop' },
    { title: 'Sove a massa', instruction: 'Pressione e deslize para deixar a massa elástica.', type: 'knead' },
    { title: 'Asse a pizza', instruction: 'Leve ao forno até a borda ficar dourada.', type: 'bake' },
    { title: 'Finalize a cobertura', instruction: 'Adicione os últimos ingredientes.', type: 'decorate', items: ['Queijo', 'Azeitona', 'Manjericão', 'Tomate'] },
    { title: 'Sirva', instruction: 'A pizza está pronta para dividir!', type: 'serve' },
  ] },
  { id: 'hamburguer', name: 'Hambúrguer Artesanal', category: 'Salgados', difficulty: 'Médio', time: '5 min', description: 'Pão dourado, queijo derretido e salada crocante.', ingredients: ['Pão', 'Carne', 'Queijo', 'Alface', 'Tomate'], color: '#c98a56', reward: 130, steps: [
    { title: 'Separe os ingredientes', instruction: 'Reúna tudo para montar seu hambúrguer.', type: 'gather', items: ['Pão', 'Carne', 'Queijo', 'Alface'] },
    { title: 'Tempere a carne', instruction: 'Adicione os temperos na medida certa.', type: 'season' },
    { title: 'Grelhe a carne', instruction: 'Vire o hambúrguer para dourar os dois lados.', type: 'flip' },
    { title: 'Monte o hambúrguer', instruction: 'Escolha três complementos para o seu lanche.', type: 'decorate', items: ['Queijo', 'Alface', 'Tomate', 'Molho'] },
    { title: 'Sirva', instruction: 'Apresente o hambúrguer artesanal.', type: 'serve' },
  ] },
  { id: 'macarrao', name: 'Macarrão Cremoso', category: 'Salgados', difficulty: 'Médio', time: '5 min', description: 'Massa envolvida em molho cremoso com ervas.', ingredients: ['Macarrão', 'Creme', 'Queijo', 'Tomate', 'Ervas'], color: '#d7a36d', reward: 120, steps: [
    { title: 'Separe os ingredientes', instruction: 'Toque nos ingredientes da receita.', type: 'gather', items: ['Macarrão', 'Creme', 'Queijo', 'Tomate'] },
    { title: 'Cozinhe a massa', instruction: 'Aguarde até a massa ficar no ponto.', type: 'bake' },
    { title: 'Prepare o molho', instruction: 'Despeje os ingredientes e mexa.', type: 'pour' },
    { title: 'Misture tudo', instruction: 'Envolva a massa no molho cremoso.', type: 'mix' },
    { title: 'Finalize com ervas', instruction: 'Escolha os últimos detalhes do prato.', type: 'decorate', items: ['Queijo', 'Manjericão', 'Tomate', 'Pimenta'] },
    { title: 'Sirva', instruction: 'Leve o macarrão à mesa.', type: 'serve' },
  ] },
  { id: 'pao-queijo', name: 'Pão de Queijo', category: 'Salgados', difficulty: 'Fácil', time: '4 min', description: 'Pãezinhos mineiros dourados por fora e macios por dentro.', ingredients: ['Polvilho', 'Queijo', 'Leite', 'Ovo'], color: '#e5bf75', reward: 100, steps: [
    { title: 'Separe os ingredientes', instruction: 'Toque nos ingredientes necessários.', type: 'gather', items: ['Polvilho', 'Queijo', 'Leite', 'Ovo'] },
    { title: 'Misture a massa', instruction: 'Incorpore o queijo e os líquidos.', type: 'mix' },
    { title: 'Modele as bolinhas', instruction: 'Role a massa com movimentos de pressão.', type: 'knead' },
    { title: 'Asse até dourar', instruction: 'Coloque os pãezinhos no forno.', type: 'bake' },
    { title: 'Sirva quentinho', instruction: 'Apresente os pãezinhos recém-assados.', type: 'serve' },
  ] },
  { id: 'chocolate-quente', name: 'Chocolate Quente do Floky', category: 'Bebidas', difficulty: 'Fácil', time: '3 min', description: 'Chocolate cremoso com espuma e um toque de canela.', ingredients: ['Leite', 'Chocolate', 'Canela', 'Chantilly'], color: '#a87965', reward: 90, steps: [
    { title: 'Separe os ingredientes', instruction: 'Toque nos itens da bebida.', type: 'gather', items: ['Leite', 'Chocolate', 'Canela', 'Chantilly'] },
    { title: 'Despeje o leite', instruction: 'Segure para encher a leiteira.', type: 'pour' },
    { title: 'Misture o chocolate', instruction: 'Mexa até ficar bem cremoso.', type: 'mix' },
    { title: 'Aqueça a bebida', instruction: 'Aqueça sem deixar ferver demais.', type: 'bake' },
    { title: 'Finalize a caneca', instruction: 'Escolha coberturas para a bebida.', type: 'decorate', items: ['Chantilly', 'Canela', 'Raspas', 'Marshmallow'] },
    { title: 'Sirva ao Floky', instruction: 'Entregue a caneca quentinha.', type: 'serve' },
  ] },
];

const secretsText = [
  'Tayara, você é a minha pessoa favorita.',
  'Fiz esse mundinho especialmente para você.',
  'Minha receita favorita é passar o tempo com você.',
  'Você deixa meus dias mais doces.',
  'Entre o acaso e o destino, escolhi você com consciência.',
  'Eu te amo mais do que qualquer sobremesa.',
  'Obrigado por fazer parte da minha vida.',
  'Essa cozinha guarda um segredo: eu sou completamente apaixonado por você.',
  'Eu te amo, minha princesa. ♡',
  'Cada dia ao seu lado é um presente.',
];

const achievementList = [
  { id: 'first', title: 'Primeira Receita', desc: 'Prepare sua primeira receita.', reward: '50 moedas' },
  { id: 'three', title: 'Chef Iniciante', desc: 'Prepare três receitas diferentes.', reward: '80 moedas' },
  { id: 'sweet', title: 'Rainha dos Doces', desc: 'Prepare três receitas doces.', reward: 'Um avental especial' },
  { id: 'perfect', title: 'Colecionadora de Estrelas', desc: 'Conquiste três estrelas em uma receita.', reward: '5 corações' },
  { id: 'all', title: 'Chef Lendária', desc: 'Experimente todas as dez receitas iniciais.', reward: '200 moedas' },
  { id: 'love', title: 'Amor Eterno', desc: 'Descubra cinco mensagens secretas.', reward: 'Cena especial' },
];

const decorOptions = [
  { id: 'flowers', name: 'Vaso de flores', price: 60, desc: 'Flores delicadas para a bancada.' },
  { id: 'rug', name: 'Tapete de morangos', price: 90, desc: 'Um toque doce para o chão.' },
  { id: 'lights', name: 'Luzes quentinhas', price: 120, desc: 'Iluminação dourada aconchegante.' },
  { id: 'shelf', name: 'Prateleira de receitas', price: 150, desc: 'Seu cantinho de livros e potes.' },
];

const todayKey = () => new Date().toLocaleDateString('pt-BR');
const defaultSave = (): SaveData => ({
  version: 1, introSeen: false, level: 1, xp: 0, coins: 450, hearts: 25,
  completedRecipes: [], starsByRecipe: {}, achievements: [], secrets: [], decorTheme: 'Morango', ownedDecor: [],
  hair: 'Castanho chocolate', apron: 'Rosa morango', eye: 'Avelã',
  settings: { music: 55, effects: 75, ambience: 40, reducedMotion: false },
  daily: { date: todayKey(), recipes: 0, sweets: 0, perfect: 0, customers: 0 },
  favorites: [], albumNotes: [], gardenFlowers: 0, restaurantLevel: 1,
});

function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem('tayara-cozy-save');
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const base = defaultSave();
    const merged = { ...base, ...parsed, settings: { ...base.settings, ...parsed.settings }, daily: { ...base.daily, ...parsed.daily } } as SaveData;
    if (merged.daily.date !== todayKey()) merged.daily = { date: todayKey(), recipes: 0, sweets: 0, perfect: 0, customers: 0 };
    return merged;
  } catch {
    return defaultSave();
  }
}

function Button({ children, onClick, variant = 'primary', className = '', disabled = false, title, onPointerDown, onPointerUp, onPointerLeave, onPointerCancel }: { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary' | 'soft' | 'plain'; className?: string; disabled?: boolean; title?: string; onPointerDown?: PointerEventHandler<HTMLButtonElement>; onPointerUp?: PointerEventHandler<HTMLButtonElement>; onPointerLeave?: PointerEventHandler<HTMLButtonElement>; onPointerCancel?: PointerEventHandler<HTMLButtonElement> }) {
  return <button type="button" title={title} className={`game-btn ${variant} ${className}`} onClick={onClick} onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerLeave={onPointerLeave} onPointerCancel={onPointerCancel} disabled={disabled}>{children}</button>;
}

function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`paper-panel ${className}`}>{children}</section>;
}

function ProgressBar({ value, max = 100, className = '' }: { value: number; max?: number; className?: string }) {
  return <div className={`progress-track ${className}`}><span style={{ width: `${Math.max(0, Math.min(100, (value / max) * 100))}%` }} /></div>;
}

export default function App() {
  const [game, setGame] = useState<SaveData>(loadSave);
  const [screen, setScreen] = useState<Screen>('home');
  const [introScene, setIntroScene] = useState(0);
  const [showIntro, setShowIntro] = useState(() => !loadSave().introSeen);
  const [selectedRecipeId, setSelectedRecipeId] = useState(recipes[0].id);
  const [stepIndex, setStepIndex] = useState(0);
  const [actionProgress, setActionProgress] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [decorations, setDecorations] = useState<string[]>([]);
  const [isHolding, setIsHolding] = useState(false);
  const progressRef = useRef(0);
  const isCompletingRef = useRef(false);
  const [lastResult, setLastResult] = useState<{ recipe: string; stars: number; coins: number; xp: number } | null>(null);
  const [toast, setToast] = useState('');
  const [showLetter, setShowLetter] = useState(false);
  const holdTimer = useRef<number | null>(null);
  const mixRef = useRef<number | null>(null);
  const activeRecipe = recipes.find((r) => r.id === selectedRecipeId) || recipes[0];
  const activeStep = activeRecipe.steps[stepIndex];
  const levelNeed = 180;

  useEffect(() => {
    try { localStorage.setItem('tayara-cozy-save', JSON.stringify(game)); } catch { setToast('Não foi possível salvar neste navegador.'); }
  }, [game]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  useEffect(() => () => {
    if (holdTimer.current !== null) window.clearInterval(holdTimer.current);
    if (mixRef.current !== null) window.clearInterval(mixRef.current);
  }, []);

  const completedCount = game.completedRecipes.length;
  const starsCount = Object.values(game.starsByRecipe).reduce((sum, value) => sum + value, 0);

  const startRecipe = (id: string) => {
    setSelectedRecipeId(id);
    setStepIndex(0);
    setActionProgress(0);
    progressRef.current = 0;
    isCompletingRef.current = false;
    setPicked([]);
    setDecorations([]);
    setScreen('cook');
  };

  const closeIntro = () => {
    setShowIntro(false);
    setIntroScene(0);
    setGame((prev) => ({ ...prev, introSeen: true }));
  };

  const unlockAchievements = (prev: SaveData, nextCompleted: string[], nextSecrets: string[], earnedStars: number) => {
    const next = [...prev.achievements];
    const count = nextCompleted.length;
    const sweets = nextCompleted.filter((id) => ['bolo-morango', 'cupcake-chocolate', 'brigadeiro', 'waffle'].includes(id)).length;
    if (count >= 1 && !next.includes('first')) next.push('first');
    if (count >= 3 && !next.includes('three')) next.push('three');
    if (sweets >= 3 && !next.includes('sweet')) next.push('sweet');
    if (earnedStars === 3 && !next.includes('perfect')) next.push('perfect');
    if (count >= recipes.length && !next.includes('all')) next.push('all');
    if (nextSecrets.length >= 5 && !next.includes('love')) next.push('love');
    return next;
  };

  const finishRecipe = () => {
    const previousBest = game.starsByRecipe[activeRecipe.id] || 0;
    const stars = 3;
    const reward = activeRecipe.reward;
    setLastResult({ recipe: activeRecipe.name, stars, coins: reward, xp: 60 });
    setGame((prev) => {
      const completed = Array.from(new Set([...prev.completedRecipes, activeRecipe.id]));
      const bestStars = { ...prev.starsByRecipe, [activeRecipe.id]: Math.max(prev.starsByRecipe[activeRecipe.id] || 0, stars) };
      const newXpTotal = prev.xp + 60;
      const newLevel = Math.floor(newXpTotal / 180) + 1;
      const nextDaily = { ...prev.daily, recipes: prev.daily.recipes + 1, sweets: prev.daily.sweets + (['bolo-morango', 'cupcake-chocolate', 'brigadeiro', 'waffle'].includes(activeRecipe.id) ? 1 : 0), perfect: prev.daily.perfect + (stars === 3 ? 1 : 0) };
      const nextAchievements = unlockAchievements(prev, completed, prev.secrets, stars);
      return { ...prev, completedRecipes: completed, starsByRecipe: bestStars, coins: prev.coins + reward, hearts: prev.hearts + 8, xp: newXpTotal, level: newLevel, daily: nextDaily, achievements: nextAchievements, restaurantLevel: Math.min(6, Math.max(prev.restaurantLevel, 1 + Math.floor(completed.length / 2))) };
    });
    if (previousBest === 0) setToast('Nova receita adicionada ao seu livro!');
    setScreen('result');
  };

  const completeStep = () => {
    if (stepIndex >= activeRecipe.steps.length - 1) {
      finishRecipe();
      return;
    }
    setStepIndex((value) => value + 1);
    setActionProgress(0);
    progressRef.current = 0;
    isCompletingRef.current = false;
    setPicked([]);
    setDecorations([]);
  };

  const queueComplete = (delay = 280) => {
    if (isCompletingRef.current) return;
    isCompletingRef.current = true;
    window.setTimeout(() => completeStep(), delay);
  };

  const addAction = (amount: number, threshold = 100) => {
    const next = Math.min(threshold, progressRef.current + amount);
    progressRef.current = next;
    setActionProgress(next);
    if (next >= threshold) queueComplete(280);
  };

  const selectItem = (item: string, mode: 'pick' | 'decorate') => {
    if (mode === 'pick') {
      if (picked.includes(item)) return;
      const next = [...picked, item];
      setPicked(next);
      if (next.length >= Math.min(4, activeStep.items?.length || 4)) queueComplete(300);
    } else {
      const next = [...decorations, item];
      setDecorations(next);
      if (next.length >= 3) queueComplete(300);
    }
  };

  const startPour = () => {
    if (holdTimer.current !== null) window.clearInterval(holdTimer.current);
    setIsHolding(true);
    holdTimer.current = window.setInterval(() => {
      const next = Math.min(100, progressRef.current + 6);
      progressRef.current = next;
      setActionProgress(next);
      if (next >= 100 && holdTimer.current !== null) {
        window.clearInterval(holdTimer.current);
        holdTimer.current = null;
        setIsHolding(false);
        queueComplete(350);
      }
    }, 90);
  };

  const stopPour = () => {
    if (holdTimer.current !== null) window.clearInterval(holdTimer.current);
    holdTimer.current = null;
    setIsHolding(false);
  };

  const startMixGesture = () => {
    if (mixRef.current !== null) window.clearInterval(mixRef.current);
    mixRef.current = window.setInterval(() => {
      const next = Math.min(100, progressRef.current + 5);
      progressRef.current = next;
      setActionProgress(next);
      if (next >= 100 && mixRef.current !== null) {
        window.clearInterval(mixRef.current);
        mixRef.current = null;
        queueComplete(350);
      }
    }, 150);
  };
  const stopMixGesture = () => { if (mixRef.current !== null) window.clearInterval(mixRef.current); mixRef.current = null; };

  const unlockSecret = () => {
    const available = secretsText.filter((message) => !game.secrets.includes(message));
    if (!available.length) { setToast('Você já encontrou todas as mensagens. ♡'); return; }
    const message = available[0];
    setGame((prev) => {
      const secrets = [...prev.secrets, message];
      return { ...prev, secrets, achievements: unlockAchievements(prev, prev.completedRecipes, secrets, 0) };
    });
    setToast('Uma mensagem secreta foi descoberta!');
  };

  const buyDecor = (id: string, price: number) => {
    if (game.ownedDecor.includes(id)) { setToast('Esse mimo já é seu!'); return; }
    if (game.coins < price) { setToast('Moedinhas insuficientes. Prepare mais receitas!'); return; }
    setGame((prev) => ({ ...prev, coins: prev.coins - price, ownedDecor: [...prev.ownedDecor, id] }));
    setToast('Decoração comprada! Sua cozinha ficou mais charmosa.');
  };

  const toggleFavorite = (id: string) => setGame((prev) => ({ ...prev, favorites: prev.favorites.includes(id) ? prev.favorites.filter((item) => item !== id) : [...prev.favorites, id] }));
  const buyFlower = () => {
    if (game.coins < 35) { setToast('Você precisa de 35 moedas para plantar uma flor.'); return; }
    setGame((prev) => ({ ...prev, coins: prev.coins - 35, gardenFlowers: prev.gardenFlowers + 1 }));
  };

  const renderHeader = (title: string, subtitle?: string) => (
    <div className="section-header">
      <div className="title-stack"><button className="back-btn" onClick={() => setScreen('home')} aria-label="Voltar">‹</button><div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div></div>
      <div className="resource-pills"><span className="resource coin"><b>◉</b>{game.coins}</span><span className="resource heart"><b>♡</b>{game.hearts}</span></div>
    </div>
  );

  const renderCookingAction = () => {
    const step = activeStep;
    if (!step) return null;
    const chosenItems = step.items || ['Canela', 'Baunilha', 'Manteiga', 'Açúcar'];
    if (step.type === 'gather') return <div className="ingredient-grid">{chosenItems.map((item) => <button key={item} className={`ingredient ${picked.includes(item) ? 'picked' : ''}`} onClick={() => selectItem(item, 'pick')}><span className="ingredient-dot" />{item}<small>{picked.includes(item) ? 'Na bancada ✓' : 'Toque para pegar'}</small></button>)}</div>;
    if (step.type === 'crack') return <div className="mini-action"><div className="big-food egg">{actionProgress >= 34 ? '◡' : '◯'}<small>{Math.floor(actionProgress / 34)}/3</small></div><p>Quebre os ovos com cuidado na borda da tigela.</p><Button onClick={() => addAction(34)}>Quebrar ovo</Button></div>;
    if (step.type === 'pour') return <div className="mini-action"><div className={`pour-art ${isHolding ? 'pouring' : ''}`}><span>Leite</span><div className="pour-stream" /></div><ProgressBar value={actionProgress} /><p>{isHolding ? 'Despejando...' : 'Segure para despejar, solte quando a barra completar.'}</p><Button onPointerDown={startPour} onPointerUp={stopPour} onPointerLeave={stopPour} onPointerCancel={stopPour} className="hold-btn">{isHolding ? 'Segurando…' : 'Segure para despejar'}</Button></div>;
    if (step.type === 'mix') return <div className="mini-action"><div className="mix-bowl" onPointerDown={startMixGesture} onPointerUp={stopMixGesture} onPointerLeave={stopMixGesture} onPointerCancel={stopMixGesture}><span className="bowl-swirl">〰</span><small>Mexa em círculos</small></div><ProgressBar value={actionProgress} /><p>Arraste o dedo em círculos ou toque no botão para mexer.</p><Button onClick={() => addAction(18)}>Mexer a colher</Button></div>;
    if (step.type === 'bake') return <div className="mini-action"><div className={`oven-art ${actionProgress > 0 ? 'oven-glow' : ''}`}><span>♡</span><strong>{actionProgress >= 100 ? 'Douradinho!' : 'Forno quentinho'}</strong></div><ProgressBar value={actionProgress} /><p>O cheirinho está tomando conta da cozinha!</p><Button onClick={() => addAction(100)}>Assar até dourar</Button></div>;
    if (step.type === 'decorate') return <div className="mini-action"><div className="plate-art"><div className="plate-center">{decorations.map((item, i) => <span key={`${item}-${i}`} className="topping">{item}</span>)}</div></div><p>Escolha três acabamentos para deixar o prato com sua cara.</p><div className="topping-list">{chosenItems.map((item) => <Button key={item} variant="soft" onClick={() => selectItem(item, 'decorate')}>{item}</Button>)}</div><small className="picked-count">{decorations.length}/3 detalhes adicionados</small></div>;
    if (step.type === 'serve') return <div className="mini-action"><div className="serve-plate"><span>♡</span><b>{activeRecipe.name}</b></div><p>A Tayara está esperando para provar essa delícia!</p><Button onClick={() => queueComplete(0)}>Servir com carinho</Button></div>;
    if (step.type === 'chop') return <div className="mini-action"><div className="chop-board"><span className="chop-food">✧</span><small>{Math.floor(actionProgress / 20)}/5 cortes</small></div><p>Faça cinco cortes para preparar os ingredientes.</p><Button onClick={() => addAction(20)}>Cortar ingrediente</Button></div>;
    if (step.type === 'flip') return <div className="mini-action"><div className="pan-art"><span className="pan-food">✦</span></div><p>Vire os dois lados até ficarem douradinhos.</p><ProgressBar value={actionProgress} /><Button onClick={() => addAction(34)}>Virar na frigideira</Button></div>;
    if (step.type === 'knead') return <div className="mini-action"><div className="dough-art">♡<small>Massa macia</small></div><p>Pressione e deslize para sovar a massa.</p><ProgressBar value={actionProgress} /><Button onClick={() => addAction(20)}>Sovar massa</Button></div>;
    if (step.type === 'season') return <div className="mini-action"><div className="season-art">✧<small>Uma pitadinha de carinho</small></div><p>Adicione tempero em três pequenas pitadas.</p><ProgressBar value={actionProgress} /><Button onClick={() => addAction(34)}>Adicionar tempero</Button></div>;
    return null;
  };

  return <div className={`app-shell ${game.settings.reducedMotion ? 'reduced-motion' : ''}`}>
    <div className="ambient-glow" />
    {screen === 'home' && <main className="home-screen">
      <header className="home-top">
        <div className="brand-lockup"><span className="brand-mark">♡</span><div><div className="brand-script">Tayara's</div><div className="brand-name">COZY COOKING</div><div className="brand-sub">Receitas de Amor</div></div></div>
        <div className="home-stats"><div className="level-pill"><span>★</span><div><b>NV. {game.level}</b><ProgressBar value={game.xp % levelNeed} max={levelNeed} /></div></div><span className="resource coin"><b>◉</b>{game.coins}</span><span className="resource heart"><b>♡</b>{game.hearts}</span><button className="round-icon" onClick={() => setScreen('settings')} aria-label="Configurações">⚙</button></div>
      </header>
      <div className="home-content">
        <div className="home-copy"><span className="eyebrow">UM PEQUENO MUNDO FEITO COM AMOR</span><h1>Bem-vinda ao seu<br/><em>Cantinho, Tayara!</em></h1><p>Uma cozinha mágica, receitas deliciosas e muitas surpresas esperando por você.</p><div className="home-actions"><Button onClick={() => setScreen('recipes')} className="play-button"><span>♨</span> Jogar <b>›</b></Button><Button variant="secondary" onClick={() => setScreen('restaurant')}>Meu restaurante</Button></div><div className="home-welcome-note">“Cozinhar juntinhos é sempre mais gostoso.” <b>— Floky ♡</b></div></div>
        <div className="home-illustration"><img src="/assets/characters/tayara-floky-scene.jpg" alt="Tayara e Floky juntos na cozinha"/><div className="character-caption"><b>Tayara & Floky</b><span>Prontos para cozinhar com você!</span></div></div>
      </div>
      <nav className="home-nav">
        <button onClick={() => setScreen('recipes')}><span>▤</span>Receitas</button>
        <button onClick={() => setScreen('progress')}><span>✧</span>Progresso</button>
        <button onClick={() => setScreen('customize')}><span>♧</span>Personalizar</button>
        <button onClick={() => setScreen('achievements')}><span>★</span>Conquistas</button>
        <button onClick={() => setScreen('secrets')}><span>♡</span>Segredos</button>
        <button onClick={() => setScreen('shop')}><span>⌂</span>Loja</button>
      </nav>
      <div className="home-shortcuts"><button onClick={() => setScreen('decor')}>Decorar cozinha</button><button onClick={() => setScreen('garden')}>Jardim secreto</button><button onClick={() => setScreen('album')}>Álbum do casal</button><button onClick={() => setScreen('free')}>Cozinha livre</button><button onClick={() => setScreen('missions')}>Missões do dia</button></div>
    </main>}

    {screen === 'recipes' && <main className="content-screen">{renderHeader('Livro de Receitas', 'Cada receita guarda um pouquinho de carinho.')}<div className="recipe-summary"><div><b>{completedCount}/{recipes.length}</b><span>receitas preparadas</span></div><div><b>{starsCount} ★</b><span>estrelas conquistadas</span></div><div><b>{game.favorites.length}</b><span>favoritas</span></div></div><div className="recipe-grid">{recipes.map((recipe, index) => <article className={`recipe-card recipe-tone-${index % 5}`} key={recipe.id}><div className="recipe-card-art"><span className="recipe-category">{recipe.category}</span><div className="food-illustration"><span className="food-highlight">✧</span><b>{recipe.name}</b></div><span className="recipe-stars">{'★'.repeat(game.starsByRecipe[recipe.id] || 0)}{'☆'.repeat(3 - (game.starsByRecipe[recipe.id] || 0))}</span></div><div className="recipe-card-info"><h3>{recipe.name}</h3><p>{recipe.description}</p><div className="recipe-meta"><span>{recipe.difficulty}</span><span>{recipe.time}</span></div><div className="recipe-card-actions"><Button onClick={() => startRecipe(recipe.id)}>Cozinhar</Button><button className={`favorite-btn ${game.favorites.includes(recipe.id) ? 'active' : ''}`} onClick={() => toggleFavorite(recipe.id)} aria-label="Favoritar">♡</button></div></div></article>)}</div></main>}

    {screen === 'cook' && <main className="cook-screen">
      <header className="cook-header"><button className="back-btn" onClick={() => setScreen('recipes')}>‹</button><div><span className="eyebrow">CANTINHO DA TAYARA</span><h1>{activeRecipe.name}</h1></div><div className="cook-stars">{'☆'.repeat(3)}</div></header>
      <div className="cook-progress"><span>ETAPA {stepIndex + 1} DE {activeRecipe.steps.length}</span><ProgressBar value={stepIndex} max={activeRecipe.steps.length - 1} /></div>
      <div className="cook-stage">
        <div className="cook-backdrop"><img src="/assets/backgrounds/kitchen-day.webp" alt="Cozinha aconchegante"/><div className="stage-character"><img src="/assets/characters/tayara-floky-scene.jpg" alt="Tayara e Floky"/><span>“Você está indo muito bem!” ♡</span></div></div>
        <Panel className="recipe-step-panel"><div className="step-heading"><span className="step-number">{String(stepIndex + 1).padStart(2, '0')}</span><div><h2>{activeStep.title}</h2><p>{activeStep.instruction}</p></div></div>{renderCookingAction()}<div className="step-footer"><span>♡ Feito com amor</span>{activeStep.type === 'gather' || activeStep.type === 'decorate' ? <small>{activeStep.type === 'gather' ? `${picked.length}/${Math.min(4, activeStep.items?.length || 4)} ingredientes` : `${decorations.length}/3 detalhes`}</small> : <small>{Math.min(100, actionProgress)}% completo</small>}</div></Panel>
      </div>
      <div className="cook-bottom"><div className="cook-tip"><b>Dica da Tayara</b><span>Não tenha pressa. O segredo é cozinhar com carinho!</span></div><Button variant="soft" onClick={() => { setGame((prev) => ({ ...prev, hearts: prev.hearts + 1 })); setToast('Floky mandou um coração para dar sorte!'); }}>♡ Um carinho do Floky</Button></div>
    </main>}

    {screen === 'result' && lastResult && <main className="result-screen"><div className="result-card"><div className="result-confetti">✧　♡　✧　★　♡　✧</div><span className="eyebrow">RECEITA CONCLUÍDA</span><h1>Que delícia, Tayara!</h1><p className="result-recipe-name">{lastResult.recipe}</p><div className="result-stars">{'★'.repeat(lastResult.stars)}{'☆'.repeat(3 - lastResult.stars)}</div><h2>Você cozinhou com muito carinho!</h2><div className="reward-row"><div><b>+{lastResult.coins}</b><span>moedas</span></div><div><b>+{lastResult.xp}</b><span>experiência</span></div><div><b>+8</b><span>corações</span></div></div><div className="result-actions"><Button onClick={() => startRecipe(selectedRecipeId)}>Jogar novamente</Button><Button variant="secondary" onClick={() => setScreen('recipes')}>Voltar às receitas</Button><Button variant="soft" onClick={() => setScreen('home')}>Menu principal</Button></div></div></main>}

    {screen === 'progress' && <main className="content-screen">{renderHeader('Minha Jornada', 'Olha só o quanto sua cozinha já cresceu!')}<div className="progress-hero"><div className="level-medal">★<small>NV.</small><b>{game.level}</b></div><div className="level-info"><h2>Chef de Coração</h2><p>{game.xp} XP acumulados • faltam {Math.max(0, levelNeed - (game.xp % levelNeed))} XP para o próximo nível.</p><ProgressBar value={game.xp % levelNeed} max={levelNeed}/></div></div><div className="stat-grid"><Panel><b>{completedCount}</b><span>Receitas concluídas</span></Panel><Panel><b>{starsCount} ★</b><span>Estrelas conquistadas</span></Panel><Panel><b>{game.coins}</b><span>Moedas guardadas</span></Panel><Panel><b>{game.hearts}</b><span>Corações de carinho</span></Panel></div><Panel><h2>Restaurante em evolução</h2><p>Seu restaurante está no nível {game.restaurantLevel} de 6.</p><ProgressBar value={game.restaurantLevel} max={6}/><p className="muted-text">A cada duas receitas diferentes, o Cantinho da Tayara ganha um novo detalhe e fica mais aconchegante.</p></Panel><Panel><h2>Suas receitas favoritas</h2>{game.favorites.length ? game.favorites.map((id) => <p key={id}>♡ {recipes.find((r) => r.id === id)?.name}</p>) : <p className="muted-text">Favorite receitas no livro para encontrá-las aqui.</p>}</Panel></main>}

    {screen === 'missions' && <main className="content-screen">{renderHeader('Missões do Dia', 'Pequenos desafios, grandes recompensas.')}<div className="mission-list">{[{name:'Prepare três receitas',value:game.daily.recipes,max:3,reward:'80 moedas'},{name:'Faça três sobremesas',value:game.daily.sweets,max:3,reward:'5 corações'},{name:'Conquiste três estrelas',value:game.daily.perfect,max:1,reward:'50 moedas'}].map((mission) => <Panel key={mission.name} className="mission-card"><div className="mission-top"><div><h3>{mission.name}</h3><span>{mission.reward}</span></div><b>{Math.min(mission.value,mission.max)}/{mission.max}</b></div><ProgressBar value={mission.value} max={mission.max}/></Panel>)}</div><p className="muted-text">As missões reiniciam no próximo dia em que você abrir o jogo.</p></main>}

    {screen === 'achievements' && <main className="content-screen">{renderHeader('Conquistas', 'Cada estrelinha conta uma história.')}<div className="achievement-grid">{achievementList.map((item) => <Panel className={`achievement-card ${game.achievements.includes(item.id) ? 'unlocked' : ''}`} key={item.id}><div className="achievement-medal">{game.achievements.includes(item.id) ? '★' : '☆'}</div><div><h3>{item.title}</h3><p>{item.desc}</p><small>Recompensa: {item.reward}</small></div><span className="achievement-status">{game.achievements.includes(item.id) ? 'Conquistada' : 'Em busca'}</span></Panel>)}</div></main>}

    {screen === 'shop' && <main className="content-screen">{renderHeader('Loja do Cantinho', 'Mimos para deixar tudo ainda mais bonito.')}<div className="shop-intro"><b>Use suas moedas conquistadas jogando.</b><span>Não existem compras com dinheiro real neste jogo.</span></div><div className="shop-grid">{decorOptions.map((item, index) => <Panel key={item.id} className="shop-card"><div className={`shop-art shop-art-${index}`}><span>✧</span></div><h3>{item.name}</h3><p>{item.desc}</p><Button onClick={() => buyDecor(item.id,item.price)} disabled={game.ownedDecor.includes(item.id)}>{game.ownedDecor.includes(item.id) ? 'Já é seu ♡' : `Comprar · ${item.price} ◉`}</Button></Panel>)}</div></main>}

    {screen === 'customize' && <main className="content-screen">{renderHeader('Ateliê da Tayara', 'Escolha os detalhes da sua chef.')}<div className="customize-layout"><div className="avatar-preview"><div className="avatar-art"><img src="/assets/characters/tayara-floky-scene.jpg" alt="Tayara e Floky"/></div><h2>Tayara, a chef!</h2><p>Seu visual atual</p><span className="tag-chip">{game.apron}</span></div><div className="customize-options"><Panel><h3>Cor do cabelo</h3><div className="choice-row">{['Castanho chocolate','Azul celeste','Rosa pastel','Loiro mel'].map((value) => <button key={value} className={`choice-chip ${game.hair === value ? 'selected' : ''}`} onClick={() => setGame((prev) => ({ ...prev, hair: value }))}>{value}</button>)}</div></Panel><Panel><h3>Avental</h3><div className="choice-row">{['Rosa morango','Verde pistache','Creme florido','Chocolate'].map((value) => <button key={value} className={`choice-chip ${game.apron === value ? 'selected' : ''}`} onClick={() => setGame((prev) => ({ ...prev, apron: value }))}>{value}</button>)}</div></Panel><Panel><h3>Olhos</h3><div className="choice-row">{['Avelã','Verde menta','Azul céu','Castanho'].map((value) => <button key={value} className={`choice-chip ${game.eye === value ? 'selected' : ''}`} onClick={() => setGame((prev) => ({ ...prev, eye: value }))}>{value}</button>)}</div></Panel><p className="muted-text">As preferências ficam salvas neste dispositivo. Para mudar a arte da personagem de verdade, adicione sprites com variações de cabelo, olhos e roupas à pasta <code>public/assets/characters</code>.</p></div></div></main>}

    {screen === 'decor' && <main className="content-screen">{renderHeader('Minha Cozinha', 'Um cantinho que cresce junto com você.')}<div className="decor-scene"><img src="/assets/backgrounds/kitchen-day.webp" alt="Cozinha decorada"/><div className="decor-label">Tema atual: {game.decorTheme}</div>{game.ownedDecor.map((id) => <span className={`decor-sticker decor-${id}`} key={id}>✿</span>)}</div><div className="theme-row"><h2>Temas da cozinha</h2>{['Morango','Jardim de flores','Café francês','Lua e estrelas'].map((theme) => <button key={theme} className={`choice-chip ${game.decorTheme === theme ? 'selected' : ''}`} onClick={() => setGame((prev) => ({ ...prev, decorTheme: theme }))}>{theme}</button>)}</div><p className="muted-text">Móveis e objetos comprados na loja aparecem como lembranças da sua cozinha.</p></main>}

    {screen === 'secrets' && <main className="content-screen">{renderHeader('Mensagens Secretas', 'Floky deixou pequenos pedacinhos de amor escondidos por aqui.')}<div className="secret-room"><div className="secret-envelope">♡</div><h2>Uma cartinha para Tayara</h2><p>Toque no envelope para descobrir uma nova mensagem.</p><Button onClick={unlockSecret}>Abrir uma mensagem secreta</Button></div><div className="secret-list">{game.secrets.length ? game.secrets.map((text, index) => <Panel key={text}><span className="secret-index">Mensagem {index + 1}</span><p>“{text}”</p></Panel>) : <p className="muted-text">Nenhuma mensagem encontrada ainda. Tem carinho escondido por toda parte!</p>}</div><div className="secret-count">{game.secrets.length} de {secretsText.length} mensagens descobertas</div></main>}

    {screen === 'album' && <main className="content-screen">{renderHeader('Floky & Tayara — Nosso Álbum ♡', 'Um espaço para guardar lembranças de verdade.')}<Panel className="album-intro"><h2>Nosso Álbum</h2><p>Este cantinho está esperando pelas fotos e memórias de vocês. Nenhuma fotografia foi inventada. As imagens selecionadas ficam guardadas no armazenamento local deste navegador.</p><label className="upload-label">Adicionar fotos reais<input type="file" accept="image/*" multiple onChange={(event) => { const files = Array.from(event.target.files || []) as File[]; Promise.all(files.map((file) => new Promise<{name:string;dataUrl:string}>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve({ name: file.name, dataUrl: String(reader.result) }); reader.onerror = () => reject(new Error('Falha ao ler imagem')); reader.readAsDataURL(file); }))).then((photos) => { setGame((prev) => ({ ...prev, albumNotes: [...prev.albumNotes, ...photos] })); setToast(`${photos.length} foto(s) adicionada(s) ao álbum.`); }).catch(() => setToast('Não foi possível carregar uma das imagens.')); event.target.value = ''; }} /></label></Panel><div className="memory-grid">{['Nosso primeiro encontro','Um dia especial','Uma lembrança favorita','Uma cartinha'].map((title) => <div className="memory-frame" key={title}><div className="memory-placeholder">♡<small>Adicione uma foto</small></div><b>{title}</b><span>Data especial</span></div>)}{game.albumNotes.map((photo, index) => <div className="memory-frame" key={`${photo.name}-${index}`}><img className="album-photo" src={photo.dataUrl} alt={photo.name}/><b>{photo.name}</b><span>Memória adicionada</span></div>)}</div></main>}

    {screen === 'garden' && <main className="content-screen">{renderHeader('Jardim Secreto', 'Um lugar tranquilo para cultivar carinho.')}<div className="garden-scene"><div className="garden-sky"/><div className="garden-path"/><div className="garden-flowers">{Array.from({ length: Math.min(24, game.gardenFlowers) }).map((_, i) => <span key={i} style={{ left: `${8 + (i * 37) % 86}%`, top: `${30 + (i * 19) % 52}%` }}>✿</span>)}</div><div className="garden-note">O amor floresce quando é cuidado. ♡</div></div><Panel className="garden-controls"><h2>Plante uma flor</h2><p>Cada flor custa 35 moedas e fica guardada no seu jardim.</p><Button onClick={buyFlower}>Plantar uma flor · 35 ◉</Button><b>{game.gardenFlowers} flores plantadas</b></Panel></main>}

    {screen === 'free' && <main className="content-screen">{renderHeader('Cozinha Livre', 'Experimente sem pressa e invente combinações.')}<Panel className="free-panel"><div className="free-badge">SEM CRONÔMETRO</div><h2>Hoje a cozinha é sua!</h2><p>Escolha uma receita já desbloqueada e cozinhe no seu ritmo. Você pode repetir, decorar e experimentar.</p><Button onClick={() => startRecipe(recipes[0].id)}>Começar uma criação</Button></Panel><div className="free-favorites"><h2>Suas criações favoritas</h2>{game.favorites.length ? game.favorites.map((id) => <p key={id}>♡ {recipes.find((r) => r.id === id)?.name}</p>) : <p className="muted-text">Favorite uma receita no livro para encontrá-la por aqui.</p>}</div></main>}

    {screen === 'restaurant' && <main className="content-screen">{renderHeader('Cantinho da Tayara ♡', 'O restaurante dos seus sonhos está crescendo.')}<div className="restaurant-scene"><img src="/assets/backgrounds/kitchen-day.webp" alt="Restaurante acolhedor"/><div className="restaurant-level">NÍVEL {game.restaurantLevel} / 6</div></div><Panel><h2>{['Pequena cozinha aconchegante','Café de sobremesas','Restaurante de culinária variada','Confeitaria encantada','Restaurante premium','Palácio da culinária'][game.restaurantLevel - 1]}</h2><p>Receitas concluídas: {completedCount}. Continue cozinhando para desbloquear novas fases e decoração.</p><ProgressBar value={game.restaurantLevel} max={6}/></Panel><Button onClick={() => setScreen('recipes')}>Preparar uma receita</Button></main>}

    {screen === 'settings' && <main className="content-screen">{renderHeader('Configurações', 'Deixe o jogo confortável para você.')}<Panel className="settings-panel"><label>Música <b>{game.settings.music}%</b><input type="range" min="0" max="100" value={game.settings.music} onChange={(e) => setGame((prev) => ({ ...prev, settings: { ...prev.settings, music: Number(e.target.value) } }))}/></label><label>Efeitos sonoros <b>{game.settings.effects}%</b><input type="range" min="0" max="100" value={game.settings.effects} onChange={(e) => setGame((prev) => ({ ...prev, settings: { ...prev.settings, effects: Number(e.target.value) } }))}/></label><label>Som ambiente <b>{game.settings.ambience}%</b><input type="range" min="0" max="100" value={game.settings.ambience} onChange={(e) => setGame((prev) => ({ ...prev, settings: { ...prev.settings, ambience: Number(e.target.value) } }))}/></label><label className="toggle-setting"><span>Reduzir movimento</span><input type="checkbox" checked={game.settings.reducedMotion} onChange={(e) => setGame((prev) => ({ ...prev, settings: { ...prev.settings, reducedMotion: e.target.checked } }))}/></label></Panel><Panel><h2>Backup do progresso</h2><p>Exporte seus dados para guardar uma cópia ou importe um backup anterior.</p><div className="backup-actions"><Button onClick={() => { const blob = new Blob([JSON.stringify(game,null,2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'tayara-cozy-save.json'; a.click(); URL.revokeObjectURL(url); }}>Exportar progresso</Button><label className="upload-label">Importar backup<input type="file" accept="application/json" onChange={(event) => { const file = event.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { try { const parsed = JSON.parse(String(reader.result)) as SaveData; if (parsed.version !== 1) throw new Error('Versão incompatível'); setGame({ ...defaultSave(), ...parsed }); setToast('Progresso importado com sucesso!'); } catch { setToast('Esse arquivo não parece ser um backup válido.'); } }; reader.readAsText(file); }}/></label></div></Panel><Panel><h2>Recomeçar do zero</h2><p>Apaga o progresso salvo neste dispositivo. Essa ação não pode ser desfeita.</p><Button variant="plain" onClick={() => { if (window.confirm('Tem certeza que deseja apagar todo o progresso?')) { localStorage.removeItem('tayara-cozy-save'); setGame(defaultSave()); setShowIntro(true); setScreen('home'); } }}>Apagar progresso</Button></Panel></main>}

    {screen === 'gift' && <main className="content-screen">{renderHeader('Um Presente Para Você', 'Uma pequena surpresa guardada com todo o carinho.')}<div className="gift-card"><span className="gift-ribbon">♡</span><h1>Para Tayara</h1><p>Complete cinco receitas para abrir a caixa especial.</p><ProgressBar value={completedCount} max={5}/><Button disabled={completedCount < 5} onClick={() => setShowLetter(true)}>{completedCount >= 5 ? 'Abrir meu presente' : `Faltam ${5 - completedCount} receitas`}</Button></div></main>}

    {showIntro && <div className="intro-overlay"><div className="intro-card"><div className="intro-art"><img src="/assets/characters/tayara-floky-scene.jpg" alt="Cozinha de Tayara e Floky"/></div><span className="eyebrow">UMA HISTÓRIA FEITA PARA VOCÊ</span><div className="intro-dots">{[0,1,2].map((dot) => <span key={dot} className={introScene === dot ? 'active' : ''}/>)}</div><h2>{['Era uma vez uma garota muito especial…','Ela ganhou uma cozinha mágica, onde cada receita guarda um pouquinho de amor.','Este mundo foi criado especialmente para você, Tayara.'][introScene]}</h2><p>{['E essa história começa com uma cozinha cheia de sonhos.','Com sabores, descobertas, flores e alguém sempre torcendo por ela.','Que cada cantinho desse jogo faça você sorrir. ♡'][introScene]}</p><div className="intro-actions"><button className="skip-link" onClick={closeIntro}>Pular introdução</button><Button onClick={() => introScene < 2 ? setIntroScene((value) => value + 1) : closeIntro()}>{introScene < 2 ? 'Continuar' : 'Vamos cozinhar? ♡'}</Button></div></div></div>}
    {showLetter && <div className="intro-overlay"><div className="letter-card"><button className="close-modal" onClick={() => setShowLetter(false)}>×</button><span className="eyebrow">UMA CARTA DE FLOKY</span><h1>Tayara,</h1><p>Fiz esse pequeno mundo para você, porque você merece coisas bonitas, divertidas e cheias de amor.</p><p>Queria transformar um pouquinho do meu amor em algo que você pudesse jogar, explorar e guardar.</p><p>Espero que cada receita te faça sorrir e que cada cantinho desse jogo te lembre do quanto você é especial para mim.</p><p>Eu te amo. ♡</p><b>Com amor,<br/>Floky.</b></div></div>}
    {toast && <div className="toast-message">♡ {toast}</div>}
    <button className="gift-shortcut" onClick={() => setScreen('gift')} title="Presente secreto">♡</button>
  </div>;
}
