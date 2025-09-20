FROM node:20-alpine

# Definir diretório de trabalho
WORKDIR /usr/src/app

# Copiar arquivos de configuração
COPY package.json yarn.lock ./

# Instalar dependências
RUN yarn install

# Copiar resto do projeto
COPY . .

# Compilar TypeScript (opcional se rodar só em dev)
# RUN yarn build

# Porta exposta
EXPOSE 3000

# Comando default (modo dev)
CMD ["yarn", "dev"]
