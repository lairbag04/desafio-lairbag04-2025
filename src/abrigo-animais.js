  class AbrigoAnimais {
    constructor() {
      this.animais = {
        Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
        Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
        Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
        Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
        Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
        Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
        Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] }
      };

      this.todosBrinquedos = [
        "RATO",
        "BOLA",
        "LASER",
        "CAIXA",
        "NOVELO",
        "SKATE"
      ];
    }

    encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
      try {
        const pessoa1 = this._validarBrinquedos(brinquedosPessoa1);
        const pessoa2 = this._validarBrinquedos(brinquedosPessoa2);

        const listaAnimais = this._validarAnimais(ordemAnimais);

        const adotados = {};
        const adotadosPorPessoa = { 1: 0, 2: 0 };

        for (const animalNome of listaAnimais) {
          const animal = this.animais[animalNome];

          // Caso especial do Loco
          if (animalNome === "Loco") {
            if (
              Object.values(adotados).length > 0 &&
              !Object.values(adotados).includes("abrigo")
            ) {
              // Loco só vai se tiver companhia
              const pessoa = adotadosPorPessoa[1] < 3 ? 1 : 2;
              adotados[animalNome] = `pessoa ${pessoa}`;
              adotadosPorPessoa[pessoa]++;
            } else {
              adotados[animalNome] = "abrigo";
            }
            continue;
          }

          const pessoa1Ok = this._segueOrdem(animal.brinquedos, pessoa1);
          const pessoa2Ok = this._segueOrdem(animal.brinquedos, pessoa2);

          if (pessoa1Ok && pessoa2Ok) {
            adotados[animalNome] = "abrigo"; // empate
          } else if (pessoa1Ok && adotadosPorPessoa[1] < 3) {
            adotados[animalNome] = "pessoa 1";
            adotadosPorPessoa[1]++;
          } else if (pessoa2Ok && adotadosPorPessoa[2] < 3) {
            adotados[animalNome] = "pessoa 2";
            adotadosPorPessoa[2]++;
          } else {
            adotados[animalNome] = "abrigo";
          }
        }

        return {
          lista: Object.keys(adotados)
            .sort()
            .map((nome) => `${nome} - ${adotados[nome]}`)
        };
      } catch (err) {
        return { erro: err.message };
      }
    }

    // valida os briquedos
    _validarBrinquedos(brinquedosStr) {
      const lista = brinquedosStr.split(",").map((b) => b.trim());
      const set = new Set(lista);

      if (lista.length !== set.size) {
        throw new Error("Brinquedo inválido");
      }
      for (const b of lista) {
        if (!this.todosBrinquedos.includes(b)) {
          throw new Error("Brinquedo inválido");
        }
      }
      return lista;
    }

    // valida os animais
    _validarAnimais(animaisStr) {
      const lista = animaisStr.split(",").map((a) => a.trim());
      const set = new Set(lista);

      if (lista.length !== set.size) {
        throw new Error("Animal inválido");
      }
      for (const a of lista) {
        if (!this.animais[a]) {
          throw new Error("Animal inválido");
        }
      }
      return lista;
    }

    // checa os brinquedos
    _segueOrdem(necessarios, pessoaBrinquedos) {
      let i = 0;
      for (const brinquedo of pessoaBrinquedos) {
        if (brinquedo === necessarios[i]) {
          i++;
        }
        if (i === necessarios.length) return true;
      }
      return false;
    }
  }

  export { AbrigoAnimais as AbrigoAnimais };
