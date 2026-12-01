# Avaliações da Tutto

A automação consulta o Outscraper toda segunda-feira às 12h UTC (9h em Brasília), preservando o último arquivo caso a consulta falhe. Configure o segredo `OUTSCRAPER_API_KEY` em Settings > Secrets and variables > Actions. A primeira execução deve ser manual, em Actions > Atualizar avaliações > Run workflow. Confira o estabelecimento e as fotos obtidas antes de conectar o site.

Cada execução busca até 100 avaliações recentes; consultas repetidas podem consumir créditos. O arquivo de resultados é gravado em `data/reviews.json`. O carrossel do site ainda precisa ser conectado aos dados e a publicação automática precisa ser configurada.
