# ACESSO.GG

Site de inscrição para um campeonato competitivo de **Counter-Strike** voltado a **atletas com deficiência motora ou física**, desenvolvido como estudo de caso de acessibilidade web seguindo as diretrizes **WCAG 2.2 (nível AA)**.

> ⚠️ Todos os nomes de equipes, atletas, valores de premiação e datas são **fictícios**, usados apenas para fins de demonstração.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![WCAG](https://img.shields.io/badge/WCAG-2.2%20AA-3FA796?style=flat)

## Sobre o projeto

O ACESSO.GG parte de um problema real: campeonatos de e-sports tradicionais raramente consideram tempo de reação alternativo, periféricos adaptados ou fadiga muscular. Este site simula a página de inscrição de um circuito pensado desde o início para esse público — tanto no **conteúdo** (regras do campeonato, tipos de controle aceitos) quanto na **implementação técnica** da própria página.

## Demonstração

Abra o arquivo `index.html` em qualquer navegador — não há build, dependências ou servidor necessários.

```bash
git clone https://github.com/seu-usuario/acesso-gg.git
cd acesso-gg
# abra index.html no navegador, ou sirva localmente:
python3 -m http.server 8000
```

## Estrutura de arquivos

```
acesso-gg/
├── index.html   # marcação e conteúdo
├── style.css    # tokens visuais, layout, responsividade, estados de foco
├── script.js    # menu mobile, tamanho de fonte, alto contraste, validação do formulário
└── README.md
```

## Funcionalidades

- **Página institucional** com hero, estatísticas fictícias, seção "sobre" e cards de equipes inscritas
- **Formulário de inscrição** com validação client-side e resumo de erros navegável
- **FAQ em acordeão** nativo (`<details>`/`<summary>`), sem necessidade de JS para funcionar
- **Barra de preferências de leitura**: aumentar/diminuir texto e alternar alto contraste, sem recarregar a página
- **Menu responsivo** para telas pequenas

## Acessibilidade — critérios WCAG 2.2 (AA) endereçados

O público do campeonato é majoritariamente formado por pessoas com deficiência motora/física, então o foco recai sobre critérios de **interação por teclado, ponteiro e tempo**:

| Critério | O que foi implementado |
|---|---|
| **2.1.1 / 2.1.2** Teclado | Toda a interface é operável via teclado, sem armadilhas de foco |
| **2.4.1** Blocos de desvio | Link "pular para o conteúdo principal" no topo da página |
| **2.4.7** Foco visível | Contorno de alto contraste (`:focus-visible`) em todo elemento interativo |
| **2.5.5** Tamanho do alvo | Botões, links e campos com no mínimo 48×48px e espaçamento entre alvos |
| **2.5.1 / 2.5.2** Gestos e cancelamento de ponteiro | Nenhuma ação depende de arrastar ou clique duplo; ações disparam no "soltar" |
| **2.2.1** Tempo ajustável | Sem limite de tempo de sessão nem carrossel automático |
| **1.4.3** Contraste | Contraste mínimo de 4.5:1, com modo de alto contraste dedicado |
| **1.4.4 / 1.4.10** Redimensionamento e reflow | Texto ajustável via controles A−/A/A+, layout sem rolagem horizontal |
| **1.4.13** Conteúdo em hover/foco | Nenhum conteúdo essencial depende de hover |
| **2.5.3** Nome no papel (Label in Name) | Texto visível dos controles corresponde ao nome acessível, compatível com comando de voz |
| **3.3.1 / 3.3.3** Identificação e sugestão de erro | Erros do formulário exibidos em texto, com resumo linkado a cada campo |
| **4.1.2** Nome, função, valor | Uso de `aria-expanded`, `aria-pressed`, `role="alert"`/`role="status"` nos componentes dinâmicos |

`prefers-reduced-motion` também é respeitado, desativando transições e rolagem suave para quem configurou isso no sistema.

## Personalização

- **Paleta e tipografia**: definidas como variáveis CSS no topo de `style.css` (`--bg`, `--amber`, `--teal`, `--font-display`, etc.) — trocar ali reflete em todo o site
- **Conteúdo fictício** (equipes, estatísticas, FAQ): editar diretamente no `index.html`
- **Regras de validação do formulário**: array `required` em `script.js`

## Licença

Uso livre para fins educacionais e de demonstração.
