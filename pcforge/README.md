# PCForge

Projeto inicial funcional para montagem de PCs e verificação de compatibilidade.

## Executar localmente
1. Instala Node.js LTS: https://nodejs.org/
2. Extrai o ZIP.
3. Abre a pasta `pcforge` no terminal.
4. Executa `npm install`
5. Executa `npm run dev`
6. Abre o endereço local indicado pelo Vite.

## Publicar gratuitamente
Podes publicar o frontend no Cloudflare Pages ou GitHub Pages. Para publicação automática, coloca o projeto num repositório GitHub e liga-o ao Cloudflare Pages (build: `npm run build`, diretório: `dist`).

## Limitações importantes desta versão
- O catálogo contém exemplos demonstrativos, não um inventário de mercado atualizado.
- O motor aplica regras determinísticas a especificações estruturadas incluídas no catálogo.
- Verificações de BIOS, conectores, slots M.2/SATA, dimensões de radiadores, clearance real, QVL de memória e cabos de alimentação ainda precisam de dados completos por modelo.
- O assistente é local e baseado em regras; não é um LLM. Não usa créditos nem chamadas pagas.
- Os preços são valores ilustrativos e não devem ser usados como cotação de compra.

Antes de comprar, confirma sempre os dados oficiais do fabricante.
