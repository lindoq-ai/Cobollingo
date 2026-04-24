/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Lesson, Division } from './types';

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: "cobol-intro",
    title: "Olá, COBOL!",
    description: "Introdução à linguagem das máquinas de cartão.",
    division: Division.GENERAL,
    xpReward: 10
  },
  {
    id: "iden-div",
    title: "IDENTIFICATION DIVISION",
    description: "Dando um nome ao seu programa.",
    division: Division.IDENTIFICATION,
    xpReward: 20
  },
  {
    id: "env-div",
    title: "ENVIRONMENT DIVISION",
    description: "Configurando o hardware.",
    division: Division.ENVIRONMENT,
    xpReward: 20
  },
  {
    id: "data-div-1",
    title: "DATA DIVISION: Variáveis",
    description: "Onde os dados vivem.",
    division: Division.DATA,
    xpReward: 30
  },
  {
    id: "proc-div-1",
    title: "PROCEDURE DIVISION",
    description: "Onde a mágica acontece.",
    division: Division.PROCEDURE,
    xpReward: 30
  },
  {
    id: "display-verb",
    title: "Verbo DISPLAY",
    description: "Mostre algo na tela.",
    division: Division.PROCEDURE,
    xpReward: 15
  },
  {
    id: "data-types-1",
    title: "Tipos de Dados (PICTURE)",
    description: "PIC X, PIC 9 e muito mais.",
    division: Division.DATA,
    xpReward: 40
  },
  {
    id: "file-control",
    title: "FILE-CONTROL",
    description: "Conectando arquivos externos ao programa.",
    division: Division.ENVIRONMENT,
    xpReward: 50
  },
  {
    id: "working-storage",
    title: "WORKING-STORAGE SECTION",
    description: "Memória temporária e variáveis de trabalho.",
    division: Division.DATA,
    xpReward: 50
  },
  {
    id: "arithmetic-verbs",
    title: "ADD, SUBTRACT, MULTIPLY, DIVIDE",
    description: "Matemática básica no mainframe.",
    division: Division.PROCEDURE,
    xpReward: 60
  }
];
