// Decide o instante em que cada número cruzou a linha.
// O QR cresce na imagem conforme a pessoa se aproxima: tamanho ~ 1/distância.
// "limiar" é o tamanho do QR quando a pessoa está exatamente em cima da linha (vem da calibração).
class DetectorChegada {
  constructor(limiar) { this.limiar = limiar || null; this.zerar(); }
  zerar() { this.vistos = new Map(); }

  // n: número, tam: tamanho do QR na imagem (0 a 1), t: instante em ms.
  // Devolve {n, t, sinal} quando houve chegada, ou null.
  ver(n, tam, t) {
    let v = this.vistos.get(n);
    if (!v) this.vistos.set(n, v = { hist: [], pronto: false, leituras: 0 });
    v.leituras++;
    if (v.pronto) return null;
    const ant = v.hist[v.hist.length - 1];
    v.hist.push({ tam, t });
    if (v.hist.length > 40) v.hist.shift();
    if (!this.limiar) return this.fechar(n, v, t, 'sem-linha');
    if (tam < this.limiar) return null;
    if (ant && ant.tam < this.limiar && t - ant.t < 1000) {
      // cruzou entre dois quadros: calcula o ponto exato pela distância
      const dA = 1 / ant.tam, dB = 1 / tam, dL = 1 / this.limiar;
      return this.fechar(n, v, ant.t + (dA - dL) / (dA - dB) * (t - ant.t), 'ok');
    }
    return this.fechar(n, v, t, 'depois');
  }

  // Quem chegou perto da linha e sumiu (tapado por outra pessoa) entra marcado para conferir.
  conferirSumidos(agora) {
    const saida = [];
    if (!this.limiar) return saida;
    for (const [n, v] of this.vistos) {
      if (v.pronto || !v.hist.length) continue;
      const fim = v.hist[v.hist.length - 1];
      if (agora - fim.t < 1500) continue;
      if (fim.tam < this.limiar * 0.6) { if (agora - fim.t > 5000) v.hist = []; continue; }
      const ini = v.hist.find(h => fim.t - h.t <= 800);
      let t = fim.t;
      if (ini && ini !== fim) {
        const vel = (1 / ini.tam - 1 / fim.tam) / (fim.t - ini.t);
        if (vel > 0) t = fim.t + Math.min(1500, (1 / fim.tam - 1 / this.limiar) / vel);
      }
      saida.push(this.fechar(n, v, t, 'sumiu'));
    }
    return saida;
  }

  fechar(n, v, t, sinal) { v.pronto = true; return { n, t: Math.round(t), sinal, leituras: v.leituras }; }
}
if (typeof module !== 'undefined') module.exports = { DetectorChegada };
