```javascript
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  await prisma.administracaoPostagemPadrao.deleteMany();
  await prisma.administracaoPostagemCurta.deleteMany();
  await prisma.imagemPostagem.deleteMany();
  await prisma.postagemPadrao.deleteMany();
  await prisma.postagemCurta.deleteMany();
  await prisma.administrador.deleteMany();

  const administrador1 = await prisma.administrador.create({
    data: {
      cpf: '12345678901',
      nome: 'ClésioloSaravaia',
      email: 'clesiao@example.com',
      senha: 'senha123',
    },
  });

  const administrador2 = await prisma.administrador.create({
    data: {
      cpf: '98765432100',
      nome: 'Clesus Clasus',
      email: 'clesusclasus@example.com',
      senha: 'senha456',
    },
  });

  const postagemPadrao1 = await prisma.postagemPadrao.create({
    data: {
      titulo: 'A importância dao Clésio para a sociedade brasileira',
      conteudo:
        'blablablablablablabla Clésio é muito importante',
      data: new Date('2026-08-01T10:00:00'),
      descricao:
        'Entenda por que Clésio é importante.',
      autorCpf: administrador1.cpf,
    },
  });

  const postagemPadrao2 = await prisma.postagemPadrao.create({
    data: {
      titulo: 'Clésio e suas autenticidades',
      conteudo:
        'Clésio é muito Authentic Games',
      data: new Date('2026-08-05T14:30:00'),
      descricao:
        'Clésio.',
      autorCpf: administrador2.cpf,
    },
  });

  // 3. Imagens das postagens padrão
  await prisma.imagemPostagem.createMany({
    data: [
      {
        url: 'https://example.com/imagens/celso-1.jpg',
        ordem: 1,
        postagemId: postagemPadrao1.id,
      },
      {
        url: 'https://example.com/imagens/clesio-2.jpg',
        ordem: 2,
        postagemId: postagemPadrao1.id,
      },
      {
        url: 'https://example.com/imagens/clesiano.jpg',
        ordem: 1,
        postagemId: postagemPadrao2.id,
      },
    ],
  });

  // 4. Postagens curtas
  const postagemCurta1 = await prisma.postagemCurta.create({
    data: {
      titulo: 'Você sabia?',
      conteudo:
        'Clésio já participou de um concurso de moda.',
      data: new Date('2026-08-03T09:00:00'),
      imagem: 'https://example.com/imagens/lindeza.jpg',
      autorCpf: administrador1.cpf,
    },
  });

  const postagemCurta2 = await prisma.postagemCurta.create({
    data: {
      titulo: 'Curiosidade sobre Clésio',
      conteudo:
        'Clésio faz aniversário nesse mês.',
      data: new Date('2026-08-06T11:30:00'),
      imagem: 'https://example.com/imagens/aniversario.jpg',
      autorCpf: administrador2.cpf,
    },
  });

  // 5. Relacionamentos N:N
  await prisma.administracaoPostagemPadrao.createMany({
    data: [
      {
        administradorId: administrador1.id,
        postagemId: postagemPadrao1.id,
      },
      {
        administradorId: administrador2.id,
        postagemId: postagemPadrao1.id,
      },
      {
        administradorId: administrador2.id,
        postagemId: postagemPadrao2.id,
      },
    ],
  });

  await prisma.administracaoPostagemCurta.createMany({
    data: [
      {
        administradorId: administrador1.id,
        postagemId: postagemCurta1.id,
      },
      {
        administradorId: administrador2.id,
        postagemId: postagemCurta1.id,
      },
      {
        administradorId: administrador1.id,
        postagemId: postagemCurta2.id,
      },
    ],
  });

  console.log('Seed executado com sucesso!');
}

main()
  .catch((error) => {
    console.error('Erro ao executar o seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```
