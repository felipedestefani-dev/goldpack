import { esc } from "./format.js";

export const REGULATION_TITLE = "Regulamento";

export const DEFAULT_REGULATION = `REGULAMENTO OFICIAL

BATALHA DO BEM | GOLDPACK TCG

1. Objetivo da batalha

A Batalha do Bem é uma dinâmica competitiva de abertura de boosters Pokémon TCG, realizada ao vivo pela GoldPack na plataforma Jamble.

2. Participação

Cada booster adquirido corresponde a uma participação na batalha.

O participante poderá adquirir múltiplos boosters.

A quantidade de boosters, o valor de participação e as premiações serão divulgados antes do início da batalha.

3. Abertura dos boosters e precificação

Todos os boosters participantes serão abertos ao vivo.

As cartas serão identificadas de acordo com o respectivo comprador.

A avaliação das cartas será realizada utilizando a Liga Pokémon como referência, considerando o último preço anunciado, de acordo com a versão e as condições da carta.

4. Critério de classificação e desempate

A classificação será determinada pelo valor individual da carta de maior valor (hit).

O vencedor será o participante responsável pela abertura da carta de maior valor da batalha.

Em caso de empate, será considerado o valor da segunda maior carta dos participantes empatados.

Persistindo o empate, será considerado o valor da terceira maior carta e assim sucessivamente.

5. Premiações

Todos os participantes receberão integralmente as cartas dos boosters adquiridos, independentemente da sua classificação.

As premiações adicionais serão distribuídas conforme as posições e condições anunciadas pela GoldPack antes do início da batalha.

Premiações especiais, como maior comprador, posições específicas e demais dinâmicas complementares, seguirão as condições divulgadas para cada batalha.

6. Transparência

Todas as aberturas e avaliações serão realizadas ao vivo.

As condições da batalha deverão ser divulgadas antes da comercialização das participações.

Nenhuma regra poderá ser alterada durante a batalha em prejuízo dos participantes.

A classificação final será divulgada após a conclusão das aberturas e conferência dos valores.

7. Envio

O envio das cartas e premiações seguirá os procedimentos logísticos da GoldPack e as condições aplicáveis da plataforma Jamble.

8. Identificação dos participantes e acúmulo de premiações

A GoldPack não está limitando quantos prêmios um comprador pode ganhar, mas estabelecendo que cada identificação no ranking terá direito a apenas uma premiação por classificação.

Antes da compra, o participante deverá informar a quantidade de boosters que deseja adquirir e o nome que utilizará para identificação no ranking.

O comprador poderá utilizar diferentes nomes no ranking, mesmo que todas as compras sejam realizadas pelo mesmo login da Jamble.

A quantidade de boosters destinada a cada identificação deverá ser definida antes da confirmação da respectiva compra.

Cada identificação será considerada independente para fins de classificação e premiação.

Após a confirmação da compra, não será permitida a divisão, transferência ou alteração das identificações vinculadas aos boosters adquiridos.

As premiações são acumulativas por comprador, desde que conquistadas por identificações distintas, previamente registradas.

Cada identificação terá direito a apenas uma premiação do ranking, correspondente à sua melhor classificação, independentemente da quantidade ou do valor dos hits obtidos.

Caso uma mesma identificação obtenha múltiplos hits em posições premiadas, será considerada apenas sua melhor classificação, e as demais premiações serão destinadas aos próximos participantes elegíveis.

Não será permitida, em nenhuma hipótese, a criação ou alteração de identificações após a abertura dos respectivos boosters para fins de acúmulo de premiações.

O objetivo desta regra é preservar a transparência, o equilíbrio competitivo e a distribuição das oportunidades de premiação na Batalha do Bem.

GOLDPACK TCG | Dos álbuns às lives!`;

export function regulationHtml(text) {
  const source = String(text || "").trim() || DEFAULT_REGULATION;
  return source.split(/\n{2,}/).map((block) => {
    const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
    if (!lines.length) return "";
    const [first, ...rest] = lines;
    if (/^\d+\.\s/.test(first)) {
      return `<h2>${esc(first)}</h2>${rest.map((line) => `<p>${esc(line)}</p>`).join("")}`;
    }
    const heading = first === first.toUpperCase() && first.length <= 80 && !/[.!?]$/.test(first);
    const body = (heading ? rest : lines).map((line) => `<p>${esc(line)}</p>`).join("");
    return heading ? `<h1>${esc(first)}</h1>${body}` : body;
  }).join("");
}
