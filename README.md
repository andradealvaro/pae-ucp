# Petrópolis Resiliente

Sistema Comunitário de Mapeamento de Risco e Alertas de Emergência

## Visão Geral

Petrópolis Resiliente é uma plataforma web colaborativa projetada para fortalecer a resposta de Petrópolis a eventos climáticos extremos. O sistema une dados pluviométricos automatizados ao mapeamento em tempo real feito pela população, criando uma rede de informação que melhora significativamente a capacidade de prevenção e resposta a desastres naturais.

### Funcionalidades Principais

**Fase 1 (MVP):**
- **Mapeamento Colaborativo**: Usuários marcam alagamentos, deslizamentos e obstruções em tempo real
- **Dados Pluviométricos em Tempo Real**: Integração com API pública INMET para precipitação de Petrópolis
- **Dashboard Meteorológico**: Visualização de precipitação por estação com código de cores
- **Mapa Integrado**: Sobreposição de dados meteorológicos + eventos reportados
- **Sistema de Alertas Automáticos**: Geração de alertas baseada em índices de chuva

**Fase 2 (Próximas):**
- **Alertas Preventivos**: Notificações automáticas via SMS e Telegram
- **Resiliência de Conectividade**: Funcionalidade offline com sincronização automática
- **Moderação de Dados**: Validação e auditoria de reportes
- **Dashboard Administrativo**: Painel para defesa civil e gestores

**Fase 3 (Futuro):**
- **Rotas de Fuga**: Mapa com rotas seguras atualizadas em tempo real
- **Locais de Abrigo**: Informações sobre centros de acomodação e pontos de ajuda
- **Histórico de Eventos**: Analytics de desastres e previsão de risco

## Stack Tecnológico

- **Frontend**: Next.js 14 + React + TypeScript
- **Styling**: Tailwind CSS
- **Mapas**: Leaflet
- **Backend**: Node.js + API REST
- **Banco de Dados**: PostgreSQL (Supabase - Fase 2)
- **ORM**: Prisma (Fase 2)

## Roadmap do Projeto

### Fase 1 (Atual) - MVP de Apresentação
- [x] Setup do projeto Next.js
- [x] Componente de mapa interativo
- [x] Formulário de reporte de eventos
- [x] Exibição em tempo real dos pontos no mapa
- [x] Integração com dados pluviométricos INMET
- [x] Dashboard meteorológico com alertas
- [ ] Autenticação básica (próximo)
- [ ] Deploy inicial

### Fase 2 - Dados e Alertas
- [ ] Integração com dados pluviométricos (INMET/ANA)
- [ ] Sistema de alertas (SMS/Telegram)
- [ ] Moderação de dados
- [ ] Dashboard administrativo

### Fase 3 - Resiliência Avançada
- [ ] Funcionalidade offline com Service Workers
- [ ] Sincronização automática de dados
- [ ] Rotas de fuga com cálculo de segurança
- [ ] Integração com defesa civil

## Instalação

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Passos

```bash
# Clone o repositório
git clone https://github.com/andradealvaro/pae-ucp.git
cd pae-ucp

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local

# Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

## Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
npm run dev

# Execute os testes
npm test

# Build para produção
npm run build
npm run start
```

## Estrutura do Projeto

```
pae-ucp/
├── app/                    # Rotas e páginas do Next.js
│   ├── layout.tsx         # Layout raiz
│   ├── page.tsx           # Página inicial
│   └── api/               # Rotas da API
├── components/            # Componentes React reutilizáveis
├── lib/                   # Funções utilitárias e helpers
├── public/                # Arquivos estáticos
├── styles/                # Estilos globais
└── prisma/                # Schema do banco de dados
    └── schema.prisma
```

## Contribuindo

Este é um projeto acadêmico para o PAE (Projetos de Atividade e Extensão). Contribuições são bem-vindas!

1. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
2. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
3. Push para a branch (`git push origin feature/AmazingFeature`)
4. Abra um Pull Request

## Licença

Este projeto é licenciado sob a MIT License - veja o arquivo LICENSE para detalhes.

## Autores

- Alvaro Andrade - Engenharia de Computação, UCP

## Contato

Para dúvidas ou sugestões, abra uma issue no repositório GitHub.

---

**Nota**: Este é um projeto em desenvolvimento. A funcionalidade está em constante evolução.
