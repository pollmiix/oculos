window.armazenamentoLoja = {
  ler(chave) { try { return localStorage.getItem(chave); } catch { return null; } },
  salvar(chave, valor) { try { localStorage.setItem(chave, valor); return true; } catch { return false; } },
  remover(chave) { try { localStorage.removeItem(chave); } catch {} }
};
window.lerCarrinhoLoja = function () {
  try {
    const itens = JSON.parse(window.armazenamentoLoja.ler("mineironet_carrinho") || "[]");
    if (!Array.isArray(itens)) return [];
    const unicos = new Map();
    for (const item of itens) {
      if (!item || typeof item !== "object" || !["string", "number"].includes(typeof item.id)) continue;
      const id = String(item.id);
      const qtd = Math.trunc(Number(item.qtd));
      if (!id || !Number.isSafeInteger(qtd) || qtd <= 0) continue;
      const anterior = unicos.get(id);
      const quantidade = Math.min(999, qtd + (anterior?.qtd || 0));
      unicos.set(id, { ...item, id, qtd: quantidade });
    }
    return [...unicos.values()];
  } catch { return []; }
};
window.escaparLoja = valor => String(valor ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
window.fetchLoja = async function (url, options = {}, timeout = 12000) {
  if (typeof AbortController === "undefined") return fetch(url, options);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try { return await fetch(url, { ...options, signal: controller.signal }); }
  finally { clearTimeout(timer); }
};

window.LOJA_PADRAO = {
  versaoReducaoPrecos: 2,
  versaoPrecosInteligentes: 3,
  versaoDescontoPixInteligentes: 2,
  versaoPrecosFemininos: 3,
  versaoPrecosMasculinos: 3,
  versaoPrecosOutros: 3,
  versaoCatalogo: 3,
  loja: {
    nome: "Vemari Ótica",
    razaoSocial: "Vemari Otica LTDA",
    slogan: "Óculos, design e tecnologia.",
    whatsapp: "5511962217480",
    telefone: "(11) 2440-6457",
    email: "itagrs@terra.com.br",
    endereco: "Rua Gabriel Machado, 49, Centro, Guarulhos - SP, CEP 07011-070",
    horario: "",
    logo: "imagens/vemari-logo.png",
    banner: "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/0b4f6688-00eb-4767-a0b4-b4750075a4fb/0RW4011__690571__P21__shad__qt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
    favicon: "imagens/vemari-logo.png"
  },
  pix: {
    chave: "",
    tipo: "CNPJ",
    nomeRecebedor: "Vemari Otica LTDA",
    cidade: "São Paulo",
    mensagem: "Pedido Vemari Ótica"
  },
  pagamento: {
    metodo: "pix",
    gateway: {
      provedor: "",
      chavePublica: "",
      codigoSplit: ""
    }
  },
  categorias: [
    "Todos",
    "Óculos inteligentes",
    "Armações femininas",
    "Armações masculinas",
    "Outros óculos de grau"
  ],
  produtos: [
    {
      id: "rayban-meta-wayfarer-gen2-rw4012-601-1m-53",
      aplicarDescontoPix: true,
      sku: "RW4012 601/1M 53",
      nome: "Óculos de Sol Ray-Ban Meta Wayfarer Gen 2 RW4012 601/1M 53",
      categoria: "Óculos inteligentes",
      preco: 107.77,
      precoPromocional: 107.77,
      precoPix: 96.99,
      antigo: 1981.91,
      estoque: 0,
      destaque: false,
      imagem: "https://oticasdiniz.vtexassets.com/arquivos/ids/712302-800-800?aspect=true&height=800&v=639241468214730000&width=800",
      imagens: [
        "https://oticasdiniz.vtexassets.com/arquivos/ids/712305-800-800?aspect=true&height=800&v=639241468216970000&width=800",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/712309-800-800?aspect=true&height=800&v=639241468219070000&width=800",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/712311-800-800?aspect=true&height=800&v=639241468221030000&width=800",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/712313-800-800?aspect=true&height=800&v=639241468222730000&width=800",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/712316-800-800?aspect=true&height=800&v=639241468224430000&width=800",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/712322-800-800?aspect=true&height=800&v=639241468226400000&width=800"
      ],
      corArmacao: "Preto brilhante",
      lente: "Transitions verde grafite",
      tamanho: "53",
      paginaOrigem: "https://www.oticasdiniz.com.br/oculos-de-sol-ray-ban-meta-wayfarer-gen-2-rw4012-preto-brilhante--transitions-verde-grafite-unissex-1820422/p",
      descricao: "Óculos inteligentes Ray-Ban Meta Wayfarer Gen 2 com armação preto brilhante e lentes Transitions verde grafite, tamanho 53. Integra câmera, áudio open-ear, microfones e recursos Meta AI. Confirme os recursos, preço e disponibilidade por região antes da compra."
    },
    {
      id: "rayban-meta-wayfarer-gen2-rw4012-601st350",
      aplicarDescontoPix: true,
      sku: "RW4012 601ST350",
      nome: "Óculos de Sol Ray-Ban Meta Wayfarer Gen 2 RW4012 601ST350",
      categoria: "Óculos inteligentes",
      preco: 104.18,
      precoPromocional: 104.18,
      precoPix: 93.76,
      antigo: 1765.91,
      estoque: 0,
      destaque: false,
      imagem: "https://oticasdiniz.vtexassets.com/arquivos/ids/711359-800-800?v=639241467616230000&width=800&height=800&aspect=true",
      imagens: [
        "https://oticasdiniz.vtexassets.com/arquivos/ids/711360-800-800?v=639241467618030000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/711361-800-800?v=639241467619800000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/711365-800-800?v=639241467622970000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/711368-800-800?v=639241467624970000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/711373-800-800?v=639241467628900000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/711376-800-800?v=639241467630770000&width=800&height=800&aspect=true"
      ],
      corArmacao: "Preto fosco",
      lente: "Grafite degradê polarizado",
      tamanho: "50",
      paginaOrigem: "https://www.oticasdiniz.com.br/oculos/oculos-inteligentes",
      descricao: "Óculos inteligentes Ray-Ban Meta Wayfarer Gen 2, preto fosco com lentes grafite degradê polarizadas, tamanho 50. Preços de referência informados para conferência; confirme preço, disponibilidade e especificações com a loja antes da compra."
    },
    {
      id: "rayban-meta-wayfarer-gen2-rw4012-601ssb50",
      aplicarDescontoPix: true,
      sku: "RW4012 601SSB50",
      nome: "Óculos de Grau Ray-Ban Meta Wayfarer Gen 2 RW4012 601SSB50",
      categoria: "Óculos inteligentes",
      preco: 103.38,
      precoPromocional: 103.38,
      precoPix: 93.04,
      antigo: 1679.51,
      estoque: 0,
      destaque: false,
      imagem: "https://oticasdiniz.vtexassets.com/arquivos/ids/724756-800-800?v=639245838847870000&width=800&height=800&aspect=true",
      imagens: [
        "https://oticasdiniz.vtexassets.com/arquivos/ids/724757-800-800?v=639245838847930000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/724758-800-800?v=639245838848000000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/724759-800-800?v=639245838848070000&width=800&height=800&aspect=true"
      ],
      corArmacao: "Preto fosco",
      lente: "Transparente com filtro de luz azul-violeta",
      tamanho: "50",
      paginaOrigem: "https://www.oticasdiniz.com.br/oculos/oculos-inteligentes",
      descricao: "Óculos inteligentes Ray-Ban Meta Wayfarer Gen 2, preto fosco com lentes transparentes com filtro de luz azul-violeta, tamanho 50. Preços de referência informados para conferência; confirme preço, disponibilidade e especificações com a loja antes da compra."
    },
    {
      id: "rayban-meta-wayfarer-gen2-rw4012-preto-verde-g15",
      aplicarDescontoPix: true,
      sku: "RW4012",
      nome: "Óculos de Sol Ray-Ban Meta Wayfarer Gen 2 RW4012 Preto Brilhante / Verde G-15",
      categoria: "Óculos inteligentes",
      preco: 103.78,
      precoPromocional: 103.78,
      precoPix: 93.4,
      antigo: 1679.51,
      estoque: 0,
      destaque: false,
      imagem: "https://oticasdiniz.vtexassets.com/arquivos/ids/704276-800-800?v=639241463065730000&width=800&height=800&aspect=true",
      imagens: [
        "https://oticasdiniz.vtexassets.com/arquivos/ids/704281-800-800?v=639241463067900000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/704285-800-800?v=639241463069800000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/704289-800-800?v=639241463071470000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/704291-800-800?v=639241463073330000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/704292-800-800?v=639241463075030000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/704293-800-800?v=639241463077030000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/704297-800-800?v=639241463078870000&width=800&height=800&aspect=true"
      ],
      corArmacao: "Preto brilhante",
      lente: "Verde G-15",
      tamanho: "53",
      paginaOrigem: "https://www.oticasdiniz.com.br/oculos/oculos-inteligentes",
      descricao: "Óculos inteligentes Ray-Ban Meta Wayfarer Gen 2, preto brilhante com lentes verdes G-15, tamanho 53. Preços de referência informados para conferência; confirme preço, disponibilidade e especificações com a loja antes da compra."
    },
    {
      id: "rayban-meta-headliner-gen2-rw4013-601-71",
      aplicarDescontoPix: true,
      sku: "RW4013 601/71",
      nome: "Óculos de Sol Ray-Ban Meta Headliner Gen 2 RW4013 601/71",
      categoria: "Óculos inteligentes",
      preco: 102.98,
      precoPromocional: 102.98,
      precoPix: 92.68,
      antigo: 1679.51,
      estoque: 0,
      destaque: false,
      imagem: "https://oticasdiniz.vtexassets.com/arquivos/ids/694528-800-800?v=639241456261500000&width=800&height=800&aspect=true",
      imagens: [
        "https://oticasdiniz.vtexassets.com/arquivos/ids/694540-800-800?v=639241456266270000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/694544-800-800?v=639241456268130000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/694548-800-800?v=639241456269970000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/694553-800-800?v=639241456271730000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/694561-800-800?v=639241456274100000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/694565-800-800?v=639241456275900000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/694568-800-800?v=639241456277700000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/694573-800-800?v=639241456280000000&width=800&height=800&aspect=true"
      ],
      corArmacao: "Preto brilhante",
      lente: "Verde G-15",
      tamanho: "50",
      paginaOrigem: "https://www.oticasdiniz.com.br/oculos/oculos-inteligentes",
      descricao: "Óculos inteligentes Ray-Ban Meta Headliner Gen 2, preto brilhante com lentes verdes G-15, tamanho 50. Preços de referência informados para conferência; confirme preço, disponibilidade e especificações com a loja antes da compra."
    },
    {
      id: "rayban-meta-wayfarer-gen2-rw4012-601s1z-53",
      aplicarDescontoPix: true,
      sku: "RW4012 601S1Z 53",
      nome: "Óculos de Sol Ray-Ban Meta Wayfarer Gen 2 RW4012 601S1Z 53",
      categoria: "Óculos inteligentes",
      preco: 104.58,
      precoPromocional: 104.58,
      precoPix: 94.12,
      antigo: 1914.72,
      estoque: 0,
      destaque: false,
      imagem: "https://oticasdiniz.vtexassets.com/arquivos/ids/687322-800-800?v=639244891043330000&width=800&height=800&aspect=true",
      imagens: [
        "https://oticasdiniz.vtexassets.com/arquivos/ids/687323-800-800?v=639244891043470000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/687324-800-800?v=639244891043530000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/687325-800-800?v=639244891043530000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/687326-800-800?v=639244891043600000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/687327-800-800?v=639244891043630000&width=800&height=800&aspect=true"
      ],
      corArmacao: "Preto fosco",
      lente: "Transitions transparente/cinza",
      tamanho: "53",
      paginaOrigem: "https://www.oticasdiniz.com.br/ray-ban/oculos?map=ft%2Ccategory-1",
      descricao: "Óculos inteligentes Ray-Ban Meta Wayfarer Gen 2, preto fosco com lentes Transitions transparente/cinza, tamanho 53. Preços de referência informados para conferência; confirme preço, disponibilidade e especificações com a loja antes da compra."
    },
    {
      id: "rayban-meta-skyler-gen2-rw4014-601-71",
      aplicarDescontoPix: true,
      sku: "RW4014 601/71",
      nome: "Óculos de Sol Ray-Ban Meta Skyler Gen 2 RW4014 601/71",
      categoria: "Óculos inteligentes",
      preco: 107.37,
      precoPromocional: 107.37,
      precoPix: 96.63,
      antigo: 0.00,
      estoque: 0,
      destaque: false,
      imagem: "https://oticasdiniz.vtexassets.com/arquivos/ids/713580-800-800?v=639241468988170000&width=800&height=800&aspect=true",
      imagens: [
        "https://oticasdiniz.vtexassets.com/arquivos/ids/713582-800-800?v=639241468990370000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/713584-800-800?v=639241468992070000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/713587-800-800?v=639241468993770000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/713590-800-800?v=639241468995500000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/713594-800-800?v=639241468997200000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/713596-800-800?v=639241468999000000&width=800&height=800&aspect=true",
        "https://oticasdiniz.vtexassets.com/arquivos/ids/713599-800-800?v=639241469001000000&width=800&height=800&aspect=true"
      ],
      corArmacao: "Preto brilhante",
      lente: "Transitions verde grafite",
      tamanho: "52",
      paginaOrigem: "https://www.oticasdiniz.com.br/oculos/oculos-inteligentes?page=2",
      descricao: "Óculos inteligentes Ray-Ban Meta Skyler Gen 2, preto brilhante com lentes Transitions verde grafite, tamanho 52. O preço não estava disponível na referência informada; consulte e confirme o valor com a loja antes da compra."
    },
    {
      id: "rayban-meta-gen3-wayfarer-havana",
      aplicarDescontoPix: true,
      sku: "RW4011 Gen 3 · Havana",
      nome: "Ray-Ban Meta Gen 3 Wayfarer Havana",
      categoria: "Óculos inteligentes",
      preco: 105.78,
      precoPromocional: 105.78,
      precoPix: 95.2,
      antigo: 0.00,
      estoque: 0,
      destaque: false,
      imagem: "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/0b4f6688-00eb-4767-a0b4-b4750075a4fb/0RW4011__690571__P21__shad__qt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
      imagens: [
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/6c83bc74-1f4f-4c10-8f56-b4750075a4c6/0RW4011__690571__P21__shad__fr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/9b59eed0-f191-4b0f-a5a7-b4750075a483/0RW4011__690571__P21__shad__lt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/0d41da39-292c-4618-8a82-b4750075a452/0RW4011__690571__P21__shad__bk.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/28881696-502e-4ea3-8fb7-b4750075a470/0RW4011__690571__P21__shad__cfr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/4299cc97-e5b0-4376-aad7-b4750075a432/0RW4011__690571__P21__shad__al2.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2"
      ],
      corArmacao: "Havana",
      lente: "Solar",
      paginaOrigem: "https://www.ray-ban.com/brazil/electronics/RW4011ray-ban%20meta%20gen%203%20wayfarer-havana/8056266261497",
      descricao: "Ray-Ban Meta Gen 3 Wayfarer, armação Havana. Preço de referência consultado no catálogo oficial; confirme valor e disponibilidade com a loja antes da compra."
    },
    {
      id: "rayban-meta-gen3-aviator-limited-bege",
      aplicarDescontoPix: true,
      sku: "RW4016 Gen 3 · Limited Edition",
      nome: "Ray-Ban Meta Gen 3 Aviator Limited Edition Bege",
      categoria: "Óculos inteligentes",
      preco: 108.97,
      precoPromocional: 108.97,
      precoPix: 98.07,
      antigo: 0.00,
      estoque: 0,
      destaque: false,
      imagem: "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/181ba06e-c8e4-467f-a3ca-b47b009c2199/0RW4016__6907M4__P21__shad__al31.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
      imagens: [
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/c4e033b2-3b49-485e-b55b-b47b009c2320/0RW4016__6907M4__P21__shad__qt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/40c16fbf-ce35-449e-8980-b47b009c2307/0RW4016__6907M4__P21__shad__fr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/efbe5094-d0ae-4251-8dbe-b47b009c22f9/0RW4016__6907M4__P21__shad__al3.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/8d7cc52e-3772-4321-81f0-b47b009c21f3/0RW4016__6907M4__P21__shad__lt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/415c227e-7629-4866-b596-b47b009c2198/0RW4016__6907M4__P21__shad__bk.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2"
      ],
      corArmacao: "Bege quente leitoso",
      lente: "Transitions",
      paginaOrigem: "https://www.ray-ban.com/brazil/electronics/RW4016ray-ban%20meta%20gen%203%20aviator%20limited%20edition-bege%20quente%20leitoso/8056266259890",
      descricao: "Edição limitada Ray-Ban Meta Gen 3 Aviator, armação bege quente leitoso e lentes Transitions. Preço de referência consultado no catálogo oficial; confirme valor e disponibilidade com a loja antes da compra."
    },
    {
      id: "rayban-meta-gen3-aviator-havana",
      aplicarDescontoPix: true,
      sku: "RW4016 Gen 3 · Havana",
      nome: "Ray-Ban Meta Gen 3 Aviator Havana",
      categoria: "Óculos inteligentes",
      preco: 104.98,
      precoPromocional: 104.98,
      precoPix: 94.48,
      antigo: 0.00,
      estoque: 0,
      destaque: false,
      imagem: "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/7821944c-07bc-493e-b5dc-b475007662ec/0RW4016__690573__P21__shad__qt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
      imagens: [
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/3630f6ee-a528-4195-95e8-b475007662f7/0RW4016__690573__P21__shad__fr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/d6f961d5-28d1-4067-97e2-b47500766312/0RW4016__690573__P21__shad__lt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/4cc0f497-5973-4f6a-be0d-b475007662f4/0RW4016__690573__P21__shad__bk.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/9ade3876-5b22-450c-97a9-b475007662d9/0RW4016__690573__P21__shad__cfr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/b7e2d77e-e179-45c8-a512-b47500766429/0RW4016__690573__P21__shad__al2.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2"
      ],
      corArmacao: "Havana",
      lente: "Solar",
      paginaOrigem: "https://www.ray-ban.com/brazil/electronics/RW4016ray-ban%20meta%20gen%203%20aviator-havana/8056262981351",
      descricao: "Ray-Ban Meta Gen 3 Aviator com armação Havana. Preço de referência consultado no catálogo oficial; confirme valor e disponibilidade com a loja antes da compra."
    },
    {
      id: "rayban-meta-gen3-zena-preto",
      aplicarDescontoPix: true,
      sku: "RW4015 Gen 3 · Preto",
      nome: "Ray-Ban Meta Gen 3 Zena Preto",
      categoria: "Óculos inteligentes",
      preco: 106.97,
      precoPromocional: 106.97,
      precoPix: 96.27,
      antigo: 0.00,
      estoque: 0,
      destaque: false,
      imagem: "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/d9544938-8778-49f7-a6d3-b4750075461b/0RW4015__601_87__P21__shad__qt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
      imagens: [
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/a8d4fa79-fb63-4925-93c0-b47500754622/0RW4015__601_87__P21__shad__fr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/4d3400c3-fb9c-4fd2-8eb9-b47500754608/0RW4015__601_87__P21__shad__lt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/7cbca768-1825-4fdf-a3c3-b475007545f8/0RW4015__601_87__P21__shad__bk.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/24607c70-2f0e-4413-bee1-b47500754642/0RW4015__601_87__P21__shad__cfr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/589b69eb-83bb-4e39-92a5-b475007545d6/0RW4015__601_87__P21__shad__al2.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2"
      ],
      corArmacao: "Preto",
      lente: "Solar",
      paginaOrigem: "https://www.ray-ban.com/brazil/electronics/RW4015ray-ban%20meta%20gen%203%20zena-preto/8056266260933",
      descricao: "Ray-Ban Meta Gen 3 Zena com armação preta. Preço de referência consultado no catálogo oficial; confirme valor e disponibilidade com a loja antes da compra."
    },
    {
      id: "rayban-meta-gen3-aviator-optics-preto",
      aplicarDescontoPix: true,
      sku: "RW4016V Gen 3 · Optics",
      nome: "Ray-Ban Meta Gen 3 Aviator Optics Preto",
      categoria: "Óculos inteligentes",
      preco: 105.38,
      precoPromocional: 105.38,
      precoPix: 94.84,
      antigo: 0.00,
      estoque: 0,
      destaque: false,
      imagem: "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/ac159df6-8a88-4ce4-83d1-b47c00999876/0RW4016V__2000__P21__shad__qt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
      imagens: [
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/f4cb993e-d2bc-4bfb-8b66-b47c0099989b/0RW4016V__2000__P21__shad__fr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/070d09ed-2dcd-4175-bc56-b47c009998af/0RW4016V__2000__P21__shad__lt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/2d89a9c7-14ad-45bb-8d62-b47c00999883/0RW4016V__2000__P21__shad__bk.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/b23e76ee-92d3-45c7-9d0a-b47c00999870/0RW4016V__2000__P21__shad__cfr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/e589a7f4-5593-455d-9fe7-b47c00999709/0RW4016V__2000__P21__shad__al2.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2"
      ],
      corArmacao: "Preto",
      lente: "Para lentes de grau",
      paginaOrigem: "https://www.ray-ban.com/brazil/electronics/RW4016Vray-ban%20meta%20gen%203%20aviator%20optics-preto/8056266302053",
      descricao: "Ray-Ban Meta Gen 3 Aviator Optics, desenvolvido para receber lentes de grau. Preço de referência consultado no catálogo oficial; confirme valor e disponibilidade com a loja antes da compra."
    },
    {
      id: "rayban-meta-gen3-zena-optics-rosa",
      aplicarDescontoPix: true,
      sku: "RW4015V Gen 3 · Optics",
      nome: "Ray-Ban Meta Gen 3 Zena Optics Rosa Blush",
      categoria: "Óculos inteligentes",
      preco: 106.57,
      precoPromocional: 106.57,
      precoPix: 95.91,
      antigo: 0.00,
      estoque: 0,
      destaque: false,
      imagem: "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/df5549c4-fd49-498f-95c4-b47c009990ef/0RW4015V__8553__P21__shad__qt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
      imagens: [
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/5f76387f-fd4f-4be6-9427-b47c00999084/0RW4015V__8553__P21__shad__fr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/d4ddbdee-34e6-4705-9913-b47c009990a5/0RW4015V__8553__P21__shad__lt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/f4a5ca38-dc15-40c5-b55e-b47c009990f7/0RW4015V__8553__P21__shad__bk.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/5a22ba3f-0915-441d-ac88-b47c009990a9/0RW4015V__8553__P21__shad__cfr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/d5d2c099-6954-40a4-a32e-b47c00999087/0RW4015V__8553__P21__shad__al2.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2"
      ],
      corArmacao: "Rosa blush leitoso",
      lente: "Para lentes de grau",
      paginaOrigem: "https://www.ray-ban.com/brazil/electronics/RW4015Vray-ban%20meta%20gen%203%20zena%20optics-rosa%20blush%20leitoso/8056266264719",
      descricao: "Ray-Ban Meta Gen 3 Zena Optics, armação rosa blush leitoso, desenvolvida para receber lentes de grau. Preço de referência consultado no catálogo oficial; confirme valor e disponibilidade com a loja antes da compra."
    },
    {
      id: "rayban-meta-gen3-wayfarer-optics-azul",
      aplicarDescontoPix: true,
      sku: "RW4011V Gen 3 · Optics",
      nome: "Ray-Ban Meta Gen 3 Wayfarer Optics Azul Oceano",
      categoria: "Óculos inteligentes",
      preco: 106.17,
      precoPromocional: 106.17,
      precoPix: 95.55,
      antigo: 0.00,
      estoque: 0,
      destaque: false,
      imagem: "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/ac406969-6281-4ee1-b261-b47c009afb5f/0RW4011V__8555__P21__shad__qt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
      imagens: [
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/71421e54-a62a-4e17-b5ea-b47c009afb72/0RW4011V__8555__P21__shad__fr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/5d37310a-27b5-4da9-82de-b47c009afb68/0RW4011V__8555__P21__shad__lt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/4e0dd7d9-bae6-490d-9c24-b47c009afb69/0RW4011V__8555__P21__shad__bk.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/dc04a272-b20b-4149-87ce-b47c009afbb4/0RW4011V__8555__P21__shad__cfr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/21b9eb8e-4eea-4c94-b154-b47c009afb90/0RW4011V__8555__P21__shad__al2.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2"
      ],
      corArmacao: "Azul oceano transparente",
      lente: "Para lentes de grau",
      paginaOrigem: "https://www.ray-ban.com/brazil/electronics/RW4011Vray-ban%20meta%20gen%203%20wayfarer%20optics-azul%20oceano%20transparente/8056266266706",
      descricao: "Ray-Ban Meta Gen 3 Wayfarer Optics, armação azul oceano transparente, desenvolvida para receber lentes de grau. Preço de referência consultado no catálogo oficial; confirme valor e disponibilidade com a loja antes da compra."
    },
    {
      id: "rayban-meta-gen2-blayzer-optics-havana",
      aplicarDescontoPix: true,
      sku: "RW7001 Gen 2 · Optics",
      nome: "Ray-Ban Meta Gen 2 Blayzer Optics Havana",
      categoria: "Óculos inteligentes",
      preco: 108.17,
      precoPromocional: 108.17,
      precoPix: 97.35,
      antigo: 0.00,
      estoque: 0,
      destaque: false,
      imagem: "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/233dc7a4-8cda-425f-8b21-b40f00a53b89/0RW7001__8528__P21__shad__qt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
      imagens: [
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/a947e325-7cec-4a99-bac1-b40f00a53b97/0RW7001__8528__P21__shad__fr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/9d026c8a-faf1-4526-a3b7-b40f00a53d0c/0RW7001__8528__P21__shad__lt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/25d41caf-92a9-4724-ad9f-b40f00a53e6f/0RW7001__8528__P21__shad__bk.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/cdf5d52d-5d06-435a-8821-b40f00a538ad/0RW7001__8528__P21__shad__cfr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/10ad98a4-8d1e-4248-9c0e-b40f00a53d4e/0RW7001__8528__P21__shad__al2.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2"
      ],
      corArmacao: "Havana",
      lente: "Para lentes de grau",
      paginaOrigem: "https://www.ray-ban.com/brazil/electronics/RW7001ray-ban%20meta%20gen%202%20blayzer%20optics-havana/8056262944592",
      descricao: "Ray-Ban Meta Gen 2 Blayzer Optics Havana, modelo desenvolvido para receber lentes de grau. Preço de referência consultado no catálogo oficial; confirme valor e disponibilidade com a loja antes da compra."
    },
    {
      id: "rayban-meta-gen2-scriber-optics-bege",
      aplicarDescontoPix: true,
      sku: "RW7002 Gen 2 · Optics",
      nome: "Ray-Ban Meta Gen 2 Scriber Optics Bege Pedra",
      categoria: "Óculos inteligentes",
      preco: 108.57,
      precoPromocional: 108.57,
      precoPix: 97.71,
      antigo: 0.00,
      estoque: 0,
      destaque: false,
      imagem: "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/0db98758-6fab-4c5e-9f59-b40f00a66dc2/0RW7002__8531__P21__shad__qt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
      imagens: [
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/ae36f8eb-30c4-40f6-b0c7-b40f00a66e67/0RW7002__8531__P21__shad__fr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/9e8fb1db-6dc3-4157-86c5-b40f00a66e61/0RW7002__8531__P21__shad__lt.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/f75a7d86-15de-4a4d-978c-b40f00a66cc8/0RW7002__8531__P21__shad__bk.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/358c2f07-1ee3-4d2b-ba00-b40f00a66dbf/0RW7002__8531__P21__shad__cfr.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2",
        "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/56fd25aa-0c0f-4296-ac81-b40f00a66dc0/0RW7002__8531__P21__shad__al2.png?impolicy=RB_Product_clone&width=720&bgc=%23f2f2f2"
      ],
      corArmacao: "Bege pedra transparente",
      lente: "Para lentes de grau",
      paginaOrigem: "https://www.ray-ban.com/brazil/electronics/RW7002ray-ban%20meta%20gen%202%20scriber%20optics-bege%20pedra%20transparente/8056262945346",
      descricao: "Ray-Ban Meta Gen 2 Scriber Optics, armação bege pedra transparente, desenvolvida para receber lentes de grau. Preço de referência consultado no catálogo oficial; confirme valor e disponibilidade com a loja antes da compra."
    }
  ]
};

window.LOJA_PADRAO.produtos.push({
  id: "aliexpress-1005010051403075",
  sku: "AE-1005010051403075",
  nome: "Armação Vintage Quadrada Sand Grey com Filtro de Luz Azul",
  categoria: "Outros óculos de grau",
  preco: 123.99,
  precoPromocional: 123.99,
  precoPix: 111.59,
  aplicarDescontoPix: true,
  antigo: 0,
  estoque: 16,
  destaque: false,
  imagem: "imagens/produtos/armacao-sand-grey-pendente.svg",
  imagens: [],
  corArmacao: "Sand grey",
  lente: "Transparente com filtro de luz azul",
  origem: "AliExpress",
  custoFornecedor: 24.79,
  paginaOrigem: "https://pt.aliexpress.com/item/1005010051403075.html",
  descricao: "Armação quadrada vintage ultraleve, cor sand grey, com lentes transparentes e filtro de luz azul. A foto ilustrativa pode ser substituída e outras fotos adicionadas no painel de produtos."
});

if (Array.isArray(window.PRODUTOS_COLISEU)) {
  window.LOJA_PADRAO.produtos.push(...window.PRODUTOS_COLISEU.map((produto) => structuredClone(produto)));
}

window.aplicarProdutosPainelRecuperados = function (catalogo) {
  const VERSAO_RESTAURACAO_PAINEL = 1;
  if (Number(catalogo.versaoRestauracaoPainel) >= VERSAO_RESTAURACAO_PAINEL) return catalogo;
  const recuperados = Array.isArray(window.PRODUTOS_PAINEL_RECUPERADOS)
    ? window.PRODUTOS_PAINEL_RECUPERADOS
    : [];
  const produtos = [...(Array.isArray(catalogo.produtos) ? catalogo.produtos : [])];
  recuperados.forEach((produtoRecuperado) => {
    const indice = produtos.findIndex((produto) => String(produto.id) === String(produtoRecuperado.id));
    if (indice === -1) {
      produtos.push(structuredClone(produtoRecuperado));
      return;
    }
    produtos[indice] = { ...produtos[indice], ...structuredClone(produtoRecuperado) };
  });
  return { ...catalogo, produtos, versaoRestauracaoPainel: VERSAO_RESTAURACAO_PAINEL };
};

window.LOJA_PADRAO = window.aplicarProdutosPainelRecuperados(window.LOJA_PADRAO);

window.percentualDescontoPix = 10;
window.percentualDescontoPixProduto = function (produto) {
  if (!produto || produto.aplicarDescontoPix === false) return 0;
  if (produto.categoria === "Óculos inteligentes") return 10;
  if (produto.categoria === "Armações femininas") return 10;
  if (produto.categoria === "Armações masculinas") return 10;
  if (produto.categoria === "Outros óculos de grau") return 10;
  return 0;
};
window.temDescontoPix = function (produto) {
  return window.percentualDescontoPixProduto(produto) > 0;
};
window.precoComDescontoPix = function (produto) {
  if (typeof produto.preco !== "number" || !Number.isFinite(produto.preco) || produto.preco <= 0) {
    return null;
  }
  return window.temDescontoPix(produto)
    ? Math.round(produto.preco * (100 - window.percentualDescontoPixProduto(produto))) / 100
    : produto.preco;
};

const VERSAO_PRODUTOS_COMPLEMENTARES = 9;

window.aplicarProdutosComplementares = function (catalogo) {
  const resultado = {
    ...catalogo,
    categorias: [...(Array.isArray(catalogo.categorias) ? catalogo.categorias : [])],
    produtos: [...(Array.isArray(catalogo.produtos) ? catalogo.produtos : [])]
  };
  const produtosNovos = window.LOJA_PADRAO.produtos;
  window.LOJA_PADRAO.categorias.filter((categoria) => categoria !== "Todos").forEach((categoria) => {
    if (!resultado.categorias.includes(categoria)) resultado.categorias.push(categoria);
  });
  produtosNovos.forEach((produtoNovo) => {
    const produtoExistente = resultado.produtos.find((produto) => String(produto.id) === String(produtoNovo.id));
    if (!produtoExistente) {
      resultado.produtos.push(structuredClone(produtoNovo));
      return;
    }

    if (String(produtoNovo.id).startsWith("coliseu-")) {
      produtoExistente.categoria = produtoNovo.categoria;
      produtoExistente.publico = produtoNovo.publico;
    }

    if (typeof produtoExistente.descricao === "string") {
      produtoExistente.descricao = produtoExistente.descricao.replace(" A imagem é ilustrativa.", ".");
    }

    const atualizarImagemIlustrativa =
      produtoExistente.imagem === "imagens/produtos/oculos-inteligentes.svg"
      && produtoNovo.imagem !== "imagens/produtos/oculos-inteligentes.svg";
    if (atualizarImagemIlustrativa) {
      produtoExistente.imagem = produtoNovo.imagem;
      produtoExistente.imagens = Array.isArray(produtoNovo.imagens) ? [...produtoNovo.imagens] : [];
      produtoExistente.descricao = produtoNovo.descricao;
    }
    if (
      !atualizarImagemIlustrativa
      && (!Array.isArray(produtoExistente.imagens) || produtoExistente.imagens.length === 0)
      && Array.isArray(produtoNovo.imagens)
    ) {
      produtoExistente.imagens = [...produtoNovo.imagens];
    }

    if (produtoNovo.id !== "rayban-meta-wayfarer-gen2-rw4012-601-1m-53") return;
    if (atualizarImagemIlustrativa) {
      if (produtoExistente.paginaOrigem === "https://www.oticasdiniz.com.br/oculos/oculos-inteligentes") {
        produtoExistente.paginaOrigem = produtoNovo.paginaOrigem;
      }
      if (
        produtoExistente.preco === 3633.51
        && produtoExistente.precoPromocional === 3633.51
        && produtoExistente.precoPix === null
        && produtoExistente.antigo === 4128.99
      ) {
        produtoExistente.preco = produtoNovo.precoPix;
        produtoExistente.precoPromocional = produtoNovo.precoPromocional;
        produtoExistente.precoPix = produtoNovo.precoPix;
      }
    }
  });
  resultado.produtos.forEach((produto) => {
    if (produto.categoria !== "Óculos de grau") return;
    produto.categoria = "Outros óculos de grau";
    if (!produto.publico) produto.publico = "Não informado";
  });
  const catalogoRecuperado = window.aplicarProdutosPainelRecuperados(resultado);
  catalogoRecuperado.versaoProdutosComplementares = VERSAO_PRODUTOS_COMPLEMENTARES;
  return catalogoRecuperado;
};

window.aplicarCatalogoSomenteOculos = function (catalogo) {
  const produtos = Array.isArray(catalogo.produtos) ? catalogo.produtos : [];
  const categoriasExistentes = Array.isArray(catalogo.categorias) ? catalogo.categorias : [];
  const categoriasProdutos = produtos
    .map((produto) => typeof produto.categoria === "string" ? produto.categoria.trim() : "")
    .filter((categoria) => categoria && categoria !== "Todos");
  const categorias = [
    "Todos",
    ...new Set([
      ...window.LOJA_PADRAO.categorias.filter((categoria) => categoria !== "Todos"),
      ...categoriasExistentes.filter((categoria) => categoria && categoria !== "Todos"),
      ...categoriasProdutos
    ])
  ];
  return {
    ...catalogo,
    categorias,
    produtos
  };
};

window.carregarLojaConfigurada = function () {
  const chave = "mineironet_loja";
  const salvo = window.armazenamentoLoja.ler(chave);
  if (!salvo) return structuredClone(window.LOJA_PADRAO);

  let dadosSalvos;
  try {
    dadosSalvos = JSON.parse(salvo);
  } catch {
    return structuredClone(window.LOJA_PADRAO);
  }
  if (!dadosSalvos || typeof dadosSalvos !== "object" || Array.isArray(dadosSalvos)) return structuredClone(window.LOJA_PADRAO);
  dadosSalvos.produtos = Array.isArray(dadosSalvos.produtos)
    ? dadosSalvos.produtos.filter(produto => produto && typeof produto === "object")
    : structuredClone(window.LOJA_PADRAO.produtos);
  if (!Array.isArray(dadosSalvos.categorias)) dadosSalvos.categorias = [...window.LOJA_PADRAO.categorias];

  // Update browser-saved prices once; reloading must not repeat the reduction.
  if ((Number(dadosSalvos.versaoReducaoPrecos) || 0) < 2) {
    for (let versao = Number(dadosSalvos.versaoReducaoPrecos) || 0; versao < 2; versao++) {
      const fator = versao === 0 ? 0.6 : 0.8;
      if (Array.isArray(dadosSalvos.produtos)) {
        dadosSalvos.produtos.forEach((produto) => {
          ["preco", "antigo", "precoPix", "precoPromocional"].forEach((campo) => {
            if (typeof produto[campo] === "number" && Number.isFinite(produto[campo])) {
              produto[campo] = Math.round((produto[campo] * fator + Number.EPSILON) * 100) / 100;
            }
          });
        });
      }
    }
    dadosSalvos.versaoReducaoPrecos = 2;
    window.armazenamentoLoja.salvar(chave, JSON.stringify(dadosSalvos));
  }

  if ((Number(dadosSalvos.versaoPrecosInteligentes) || 0) < 3) {
    const precos = new Map(window.LOJA_PADRAO.produtos
      .filter((produto) => produto.categoria === "Óculos inteligentes")
      .map((produto) => [String(produto.id), produto.preco]));
    if (Array.isArray(dadosSalvos.produtos)) {
      dadosSalvos.produtos.forEach((produto) => {
        const preco = precos.get(String(produto.id));
        if (preco === undefined || produto.categoria !== "Óculos inteligentes") return;
        Object.assign(produto, { preco, precoPix: Math.round(preco * 90) / 100, precoPromocional: preco, aplicarDescontoPix: true });
      });
    }
    dadosSalvos.versaoPrecosInteligentes = 3;
    window.armazenamentoLoja.salvar(chave, JSON.stringify(dadosSalvos));
  }

  if ((Number(dadosSalvos.versaoDescontoPixInteligentes) || 0) < 2) {
    const ids = new Set(window.LOJA_PADRAO.produtos.filter(p => p.categoria === "Óculos inteligentes").map(p => String(p.id)));
    if (Array.isArray(dadosSalvos.produtos)) {
      dadosSalvos.produtos.forEach((produto) => {
        if (!ids.has(String(produto.id)) || produto.categoria !== "Óculos inteligentes") return;
        produto.aplicarDescontoPix = true;
        produto.precoPix = window.precoComDescontoPix(produto);
      });
    }
    dadosSalvos.versaoDescontoPixInteligentes = 2;
    window.armazenamentoLoja.salvar(chave, JSON.stringify(dadosSalvos));
  }

  if ((Number(dadosSalvos.versaoPrecosFemininos) || 0) < 3) {
    const precos = new Map(window.LOJA_PADRAO.produtos.filter(p => p.categoria === "Armações femininas").map(p => [String(p.id), p.preco]));
    if (Array.isArray(dadosSalvos.produtos)) {
      dadosSalvos.produtos.forEach((produto) => {
        const preco = precos.get(String(produto.id));
        if (preco === undefined || produto.categoria !== "Armações femininas") return;
        Object.assign(produto, { preco, precoPromocional: preco, aplicarDescontoPix: true });
        produto.precoPix = window.precoComDescontoPix(produto);
      });
    }
    dadosSalvos.versaoPrecosFemininos = 3;
    window.armazenamentoLoja.salvar(chave, JSON.stringify(dadosSalvos));
  }

  if ((Number(dadosSalvos.versaoPrecosMasculinos) || 0) < 3) {
    const precos = new Map(window.LOJA_PADRAO.produtos.filter(p => p.categoria === "Armações masculinas").map(p => [String(p.id), p.preco]));
    if (Array.isArray(dadosSalvos.produtos)) {
      dadosSalvos.produtos.forEach((produto) => {
        const preco = precos.get(String(produto.id));
        if (preco === undefined || produto.categoria !== "Armações masculinas") return;
        Object.assign(produto, { preco, precoPromocional: preco, aplicarDescontoPix: true });
        produto.precoPix = window.precoComDescontoPix(produto);
      });
    }
    dadosSalvos.versaoPrecosMasculinos = 3;
    window.armazenamentoLoja.salvar(chave, JSON.stringify(dadosSalvos));
  }

  if ((Number(dadosSalvos.versaoPrecosOutros) || 0) < 3) {
    const precos = new Map(window.LOJA_PADRAO.produtos.filter(p => p.categoria === "Outros óculos de grau").map(p => [String(p.id), p.preco]));
    if (Array.isArray(dadosSalvos.produtos)) {
      dadosSalvos.produtos.forEach((produto) => {
        const preco = precos.get(String(produto.id));
        if (preco === undefined || produto.categoria !== "Outros óculos de grau") return;
        Object.assign(produto, { preco, precoPromocional: preco, aplicarDescontoPix: true });
        produto.precoPix = window.precoComDescontoPix(produto);
      });
    }
    dadosSalvos.versaoPrecosOutros = 3;
    window.armazenamentoLoja.salvar(chave, JSON.stringify(dadosSalvos));
  }

  const loja = {
    ...structuredClone(window.LOJA_PADRAO),
    ...dadosSalvos,
    versaoEstoqueInicial: Number(dadosSalvos.versaoEstoqueInicial) || 0,
    loja: { ...window.LOJA_PADRAO.loja, ...dadosSalvos.loja },
    pix: { ...window.LOJA_PADRAO.pix, ...dadosSalvos.pix },
    pagamento: {
      ...window.LOJA_PADRAO.pagamento,
      ...dadosSalvos.pagamento,
      gateway: {
        ...window.LOJA_PADRAO.pagamento.gateway,
        ...((dadosSalvos.pagamento && dadosSalvos.pagamento.gateway) || {})
      }
    }
  };

  const camposLegados = {
    razaoSocial: ["PROVEDOR DE INTERNET MINEIRO NET UAI LTDA", "Vemari Otica LTDA"],
    whatsapp: ["5531999999999", "5511962217480"],
    telefone: ["(31) 99999-9999", "(11) 2440-6457"],
    email: ["contato@mineironetuai.com.br", "itagrs@terra.com.br"],
    endereco: ["Minas Gerais, Brasil", "Rua Gabriel Machado, 49, Centro, Guarulhos - SP, CEP 07011-070"],
    horario: ["Seg a Sáb · 8h às 18h", ""]
  };
  let dadosDaLojaAtualizados = false;
  Object.entries(camposLegados).forEach(([campo, [valorAntigo, valorNovo]]) => {
    if (loja.loja[campo] === valorAntigo) {
      loja.loja[campo] = valorNovo;
      dadosDaLojaAtualizados = true;
    }
  });
  if (loja.pix.nomeRecebedor === "MINEIRO NET UAI LTDA") {
    loja.pix.nomeRecebedor = "";
    loja.pix.cidade = "";
    dadosDaLojaAtualizados = true;
  }

  if (loja.pix.chave === "00000000000000") {
    loja.pix.chave = "";
    dadosDaLojaAtualizados = true;
  }
  if (dadosDaLojaAtualizados) window.armazenamentoLoja.salvar(chave, JSON.stringify(loja));

  let identidadeAtualizada = false;
  if (["Mineiro Cards UAI", "Mineiro Net UAI"].includes(loja.loja.nome)
    || String(loja.loja.nome || "").trim().toLowerCase() === "magnolia") {
    loja.loja.nome = window.LOJA_PADRAO.loja.nome;
    identidadeAtualizada = true;
  }
  if (loja.loja.logo === "imagens/logo.svg") {
    loja.loja.logo = window.LOJA_PADRAO.loja.logo;
    loja.loja.favicon = window.LOJA_PADRAO.loja.favicon;
    identidadeAtualizada = true;
  }
  if (
    loja.loja.slogan === "Seu próximo deck Pokémon começa aqui!"
    || loja.loja.slogan === "Internet rápida pra sua casa, uai!"
    || loja.loja.slogan === "Tecnologia, estilo e colecionáveis para o seu dia."
  ) {
    loja.loja.slogan = window.LOJA_PADRAO.loja.slogan;
    identidadeAtualizada = true;
  }
  if (loja.loja.banner === "imagens/banner.svg") {
    loja.loja.banner = window.LOJA_PADRAO.loja.banner;
    identidadeAtualizada = true;
  }
  if (identidadeAtualizada) window.armazenamentoLoja.salvar(chave, JSON.stringify(loja));

  const versaoCatalogoAtualizada = dadosSalvos.versaoCatalogo !== window.LOJA_PADRAO.versaoCatalogo;
  loja.versaoCatalogo = window.LOJA_PADRAO.versaoCatalogo;
  const lojaAtualizada = window.aplicarCatalogoSomenteOculos(window.aplicarProdutosComplementares(loja));
  const catalogoAlterado =
    lojaAtualizada.produtos.length !== loja.produtos.length
    || lojaAtualizada.produtos.some((produto, indice) => JSON.stringify(produto) !== JSON.stringify(loja.produtos[indice]))
    || Number(lojaAtualizada.versaoRestauracaoPainel) !== Number(loja.versaoRestauracaoPainel)
    || loja.categorias.some((categoria, indice) => categoria !== lojaAtualizada.categorias[indice])
    || loja.categorias.length !== lojaAtualizada.categorias.length;
  if (versaoCatalogoAtualizada || catalogoAlterado) {
    window.armazenamentoLoja.salvar(chave, JSON.stringify(lojaAtualizada));
  }
  return lojaAtualizada;
};

const STORAGE_PRODUTOS_RECENTES = "mineironet_produtos_recentes";

window.registrarProdutoVisitado = function (id) {
  if (id === undefined || id === null || String(id).trim() === "") return;
  try {
    const salvo = JSON.parse(window.armazenamentoLoja.ler(STORAGE_PRODUTOS_RECENTES) || "[]");
    const ids = Array.isArray(salvo) ? salvo.filter((produtoId) => typeof produtoId === "string") : [];
    const produtoId = String(id);
    window.armazenamentoLoja.salvar(
      STORAGE_PRODUTOS_RECENTES,
      JSON.stringify([produtoId, ...ids.filter((item) => item !== produtoId)].slice(0, 8))
    );
  } catch (erro) {
    console.error("Não foi possível salvar o histórico de produtos visitados.", erro);
  }
};

window.listarProdutosRecentes = function (produtos, limite = 4) {
  try {
    const salvo = JSON.parse(window.armazenamentoLoja.ler(STORAGE_PRODUTOS_RECENTES) || "[]");
    if (!Array.isArray(salvo)) return [];
    const produtosPorId = new Map(produtos.map((produto) => [String(produto.id), produto]));
    return salvo
      .filter((id, indice) => typeof id === "string" && salvo.indexOf(id) === indice)
      .map((id) => produtosPorId.get(id))
      .filter(Boolean)
      .slice(0, limite);
  } catch (erro) {
    console.error("Não foi possível carregar o histórico de produtos visitados.", erro);
    return [];
  }
};

window.carregarLojaRemota = async function () {
  const local = window.carregarLojaConfigurada();
  if (window.location.protocol === "file:") return local;
  try {
    const response = await window.fetchLoja("/api/store", { cache: "no-store" });
    if (response.status === 404) throw new Error("Catálogo indisponível.");
    if (!response.ok) throw new Error(`O servidor respondeu ${response.status}.`);
    const dados = await response.json();
    const catalogoComServidor = {
      ...local,
      ...dados,
      versaoEstoqueInicial: Number(dados.versaoEstoqueInicial) || 0,
      versaoProdutosComplementares: Number(dados.versaoProdutosComplementares) || 0,
      loja: { ...window.LOJA_PADRAO.loja, ...dados.loja },
      pix: { ...window.LOJA_PADRAO.pix, ...dados.pix },
      pagamento: {
        ...window.LOJA_PADRAO.pagamento,
        ...dados.pagamento,
        gateway: {
          ...window.LOJA_PADRAO.pagamento.gateway,
          ...((dados.pagamento && dados.pagamento.gateway) || {})
        }
      }
    };
    const dadosLegados = {
      razaoSocial: ["PROVEDOR DE INTERNET MINEIRO NET UAI LTDA", "Vemari Otica LTDA"],
      whatsapp: ["5531999999999", "5511962217480"],
      telefone: ["(31) 99999-9999", "(11) 2440-6457"],
      email: ["contato@mineironetuai.com.br", "itagrs@terra.com.br"],
      endereco: ["Minas Gerais, Brasil", "Rua Gabriel Machado, 49, Centro, Guarulhos - SP, CEP 07011-070"],
      horario: ["Seg a Sáb · 8h às 18h", ""]
    };
    Object.entries(dadosLegados).forEach(([campo, [antigo, atual]]) => {
      if (catalogoComServidor.loja[campo] === antigo) catalogoComServidor.loja[campo] = atual;
    });
    if (catalogoComServidor.pix.nomeRecebedor === "MINEIRO NET UAI LTDA") {
      catalogoComServidor.pix.nomeRecebedor = "";
      catalogoComServidor.pix.cidade = "";
    }
    if (["Mineiro Cards UAI", "Mineiro Net UAI"].includes(catalogoComServidor.loja.nome)
      || String(catalogoComServidor.loja.nome || "").trim().toLowerCase() === "magnolia") {
      catalogoComServidor.loja.nome = window.LOJA_PADRAO.loja.nome;
    }
    if (catalogoComServidor.loja.logo === "imagens/logo.svg") {
      catalogoComServidor.loja.logo = window.LOJA_PADRAO.loja.logo;
      catalogoComServidor.loja.favicon = window.LOJA_PADRAO.loja.favicon;
    }
    if (
      catalogoComServidor.loja.slogan === "Seu próximo deck Pokémon começa aqui!"
      || catalogoComServidor.loja.slogan === "Internet rápida pra sua casa, uai!"
      || catalogoComServidor.loja.slogan === "Tecnologia, estilo e colecionáveis para o seu dia."
    ) {
      catalogoComServidor.loja.slogan = window.LOJA_PADRAO.loja.slogan;
    }
    if (catalogoComServidor.loja.banner === "imagens/banner.svg") {
      catalogoComServidor.loja.banner = window.LOJA_PADRAO.loja.banner;
    }
    // Published products and stock come from the server. Do not re-import
    // removed products or overwrite inventory with a restored sample catalog.
    catalogoComServidor.produtos = Array.isArray(dados.produtos) ? dados.produtos : [];
    return { ...window.aplicarCatalogoSomenteOculos(catalogoComServidor), catalogoDisponivel: true };
  } catch (erro) {
    console.error("Não foi possível carregar a configuração compartilhada da loja.", erro);
    // Live Server cannot run the API. Keep the local preview visible without
    // treating bundled or browser-saved inventory as confirmed server stock.
    const hostname = window.location.hostname;
    if (["localhost", "127.0.0.1", "[::1]"].includes(hostname)) {
      return {
        ...local,
        catalogoDisponivel: false,
        produtos: local.produtos.map((produto) => ({ ...produto, estoque: 0 }))
      };
    }
    // Never offer a restored sample catalog when the live inventory is unavailable.
    return { ...local, produtos: [], catalogoDisponivel: false };
  }
};
