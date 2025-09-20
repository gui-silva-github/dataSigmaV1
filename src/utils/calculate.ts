export function calcModaDadosBrutos(data: number[]): number[] {
  if (!data || data.length === 0) return [];

  const frequencies: { [key: number]: number } = {};
  data.forEach(value => { frequencies[value] = (frequencies[value] || 0) + 1; });

  const Fi = Object.values(frequencies);
  if (Fi.length === 0) return [];

  const maxFrequency = Math.max(...Fi);

  const allEqual = Fi.every(f => f === Fi[0]);
  if (allEqual) return [];

  const modas: number[] = [];
  for (const key in frequencies) {
    if (frequencies[key] === maxFrequency) {
      modas.push(Number(key));
    }
  } return modas;
}

export function calcModa(Xi: number[], Fi: number[]): number[] | null {

  let modas: number[] = [];
  let maxFrequency = Math.max(...Fi);

  Fi.forEach((frequency, i) => {
    if (frequency > 1 && frequency === maxFrequency) modas.push(Xi[i]);
  });

  return modas;
}

export function getModaType(modas: number[]): string {
  if (!modas || modas.length === 0) return "Amodal";
  const names = [
    "Unimodal", "Bimodal", "Trimodal", "Tetramodal",
    "Pentamodal", "Hexamodal", "Heptamodal", "Octamodal",
    "Enneamodal", "Decamodal"
  ];
  return modas.length <= 10 ? names[modas.length - 1] : "Multimodal";
}

export function calcMedia(Xi: number[], Fi: number[]): number {
  if (!Fi || Fi.length === 0 || !Xi || Xi.length === 0) return 0;
  let sumXiFi = 0;
  const sumFi = amostraLength(Fi);
  if (sumFi === 0) return 0;

  for (let i = 0; i < Fi.length; i++) {
    sumXiFi += (Xi[i] ?? 0) * (Fi[i] ?? 0);
  }

  return parseFloat((sumXiFi / sumFi).toFixed(2));
}

export function calcMediana(Xi: number[], Fi: number[]): number | null {
  const freqAcumulada = calcFreqAcumulada(Fi);
  const posicaoMediana = freqAcumulada[freqAcumulada.length - 1] / 2;

  const i = freqAcumulada.findIndex(freq => posicaoMediana <= freq);
  return i !== -1 ? Xi[i] : (Xi[i] + Xi[i + 1]) / 2;
}

export function calcMedianaDadosBrutos(dados: number[]): number {
  const sortedDados = dados.sort((a, b) => a - b);
  const n = sortedDados.length;

  if (n % 2 === 1) {
    const indiceMediana = Math.floor(n / 2);
    return sortedDados[indiceMediana];
  } else {
    const indice1 = n / 2 - 1;
    const indice2 = n / 2;
    return (sortedDados[indice1] + sortedDados[indice2]) / 2;
  }
}

export function calcVariancia(Xi: number[], Fi: number[]) {
  if (!Fi || Fi.length === 0 || !Xi || Xi.length === 0) return 0;
  const sumFi = amostraLength(Fi);
  if (sumFi <= 1) return 0;

  const media = calcMedia(Xi, Fi);
  let sumXi_medXi_Fi = 0;
  for (let i = 0; i < Fi.length; i++) {
    const xi = Xi[i] ?? 0;
    const fi = Fi[i] ?? 0;
    sumXi_medXi_Fi += ((xi - media) ** 2) * fi;
  }

  return parseFloat((sumXi_medXi_Fi / (sumFi - 1)).toFixed(2));
}

export function calcDesvioPadrao(variancia: number): number {
  if (variancia == null || isNaN(variancia) || variancia < 0) return 0;
  return parseFloat(Math.sqrt(variancia).toFixed(2));
}

export function calcCoeficienteVariacao(desvioPadrao: number, media: number): number {
  if (!media || media === 0) return NaN;
  return parseFloat((100 * desvioPadrao / media).toFixed(2));
}

export function calcFreqAcumulada(Fi: number[]) {
  if (!Fi || Fi.length === 0) return [];
  const freqAcumulada: number[] = [];
  let facAnterior = 0;
  Fi.forEach(freq => {
    facAnterior += freq;
    freqAcumulada.push(facAnterior);
  });
  return freqAcumulada;
}

function amostraLength(Fi: number[]): number {
  if (!Fi || Fi.length === 0) return 0;
  return Fi.reduce((a, b) => a + (b || 0), 0);
}

export function calcPontoMedio(Li: number[], Ls: number[]): number[] {
  const pmi: number[] = [];
  if (!Li || !Ls) return pmi;
  const length = Math.min(Li.length, Ls.length);
  for (let i = 0; i < length; i++) pmi.push(parseFloat(((Li[i] + Ls[i]) / 2).toFixed(2)));
  return pmi;
}

export function calcAmplitudeClasse(Li: number[], Ls: number[]): number[] {
  const amplitudes: number[] = [];
  if (!Li || !Ls) return amplitudes;
  const length = Math.min(Li.length, Ls.length);
  for (let i = 0; i < length; i++) amplitudes.push(parseFloat((Ls[i] - Li[i]).toFixed(2)));
  return amplitudes;
}

export function calcModaCzuber(Li: number[], Fi: number[], amplitudes: number[]): number[] | null {
  if (!Fi || Fi.length === 0 || !Li || Li.length === 0) {
    return null;
  }

  const maxFreq = Math.max(...Fi);

  const indicesModa: number[] = [];
  Fi.forEach((f, index) => {
    if (f === maxFreq) {
      indicesModa.push(index);
    }
  });

  if (indicesModa.length === 0) {
    return null;
  }

  const modas: number[] = [];
  indicesModa.forEach(indiceModa => {
    const L = Li[indiceModa];
    const h = amplitudes[indiceModa];
    const fMo = Fi[indiceModa];
    const fAnt = indiceModa > 0 ? Fi[indiceModa - 1] : 0;
    const fPost = indiceModa < Fi.length - 1 ? Fi[indiceModa + 1] : 0;

    const d1 = fMo - fAnt;
    const d2 = fMo - fPost;

    if ((d1 + d2) !== 0) {
      const Mo = L + (d1 / (d1 + d2)) * h;
      modas.push(parseFloat(Mo.toFixed(2)));
    }
  });

  if (modas.length === 0) {
    return null;
  }

  return modas;
}

export function calcMedianaClasses(Li: number[], Ls: number[], Fi: number[]): number | null {
  if (!Li || !Ls || !Fi || Li.length === 0 || Ls.length === 0 || Fi.length === 0) {
    return null;
  }

  const N = Fi.reduce((sum, current) => sum + (current || 0), 0);
  if (N === 0) return null;

  const freqAcumulada = Fi.reduce((acc, current, i) => {
    if (i === 0) return [current || 0];
    return [...acc, acc[i - 1] + (current || 0)];
  }, [] as number[]);

  const posicaoMediana = N / 2;
  const i = freqAcumulada.findIndex(fa => fa >= posicaoMediana);
  if (i === -1) return null;

  const Fant = i > 0 ? freqAcumulada[i - 1] : 0;
  const Linf = Li[i];
  const fmed = Fi[i] || 0;
  const h = Ls[i] - Li[i];

  if (fmed === 0) return null;

  const medianaValue = parseFloat((Linf + ((posicaoMediana - Fant) / fmed) * h).toFixed(2));
  return medianaValue;
}
