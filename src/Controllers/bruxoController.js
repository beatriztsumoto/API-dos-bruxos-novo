import dados from "../Models/dados.js";
const { bruxos } = dados;

const getAllBruxos = (req, res) => {
    res.status(200).json({
        total: bruxos.length,
        bruxos: bruxos
    });
};

const getBruxosById = (req, res) => {
    let id = parseInt(req.params.id);

    const bruxo = bruxos.find(b => b.id === id);

    if (!bruxo) {
        return res.status(404).json({
          status: 404,
          success: false,
          message: "Nenhum bruxo foi encontrado no Beco Diagonal!",
          error: "WIZARD_NOT_FOUND",
          suggestions: [
            "Cheque o nome do bruxo",
            "Verifique se o bruxo esta registrado",
          ],
        });
      }
    
      res.status(200).json({
        success: true,
        bruxo: bruxo,
      });
};

const createBruxo = (req, res) => {
    const {nome, casa, ano, varinha, mascote, patrono, especialidade, vivo} = req.body;

    if(!nome || !casa){
        return res.status(400).json({
            status: 400,
            success: false,
            message: "feitiço mal feito!",
            error: "VALIDATION_ERROR",
            details: {
              house: "House selection is required",
              wand: "Wand core must be specified",
            },
          });
        }

    const novoBruxo = {
        id: bruxos.length + 1,
        nome,
        casa,
        ano,
        varinha,
        mascote,
        patrono,
        especialidade,
        vivo
    }

    const nomeExiste = bruxos.find((b) => b.nome.toLowerCase() === nome.toLowerCase());

if (nomeExiste) {
    return res.status(409).json({
        success: false,
        message: "Já existe um bruxo com esse nome!" 
    });
};
    bruxos.push(novoBruxo);

    res.status(201).json({
        success: true,
        message: "Novo bruxo criado com sucesso!",
        bruxo: novoBruxo
    })
;
};

const deleteBruxo =(req, res) => {
    let id = parseInt(req.params.id);

    const bruxoParaRemover = bruxos.find(b => b.id === id);

    if(!bruxoParaRemover ) {
        return res.status(404).json({
            success: false,
            message: "Esse bruxo não existe!"
        });
    }

    const bruxosFiltrados = bruxos.filter(bruxo => bruxo.id !== id);
    bruxos.splice(0, bruxos.length, ...bruxosFiltrados);
    res.status(200).json({
        success: true,
        message: "Bruxo deletado com sucesso!!",
        bruxoRemovido: bruxoParaRemover
    });
};

const updateBruxo = (req, res) => {
    const id = parseInt(req.params.id);

    const {nome, casa, ano, varinha, mascote, patrono, especialidade, vivo} = req.body;

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "O id deve ser um número válido"
        })
    }

    const bruxoExiste = bruxos.find(bruxo => bruxo.id === id);

    if (!bruxoExiste) {
        return res.status(400).json({
            success: false,
            message: "O bruxo não existe."
        })
    }

    const bruxosAtualizadas = bruxos.map(bruxo => {
        return bruxo.id === id
            ? {
                ...bruxo,
                ...(nome && { nome }),
                ...(casa && { casa }),
                ...(ano && { ano }),
                ...(varinha && { varinha }),
                ...(mascote  && { mascote }),
                ...(patrono  && { patrono }),
                ...(especialidade && { especialidade }),
                ...(vivo && { vivo })
            }
            : bruxo;
    });
    
    bruxos.splice(0, bruxos.length, ...bruxosAtualizadas);

    const bruxoNovo = bruxos.find(bruxo => bruxo.id === id);

    res.status(200).json({
        success: true,
        message: "Dados atualizados com sucesso",
        bruxo: bruxoNovo
    })

};


export { getAllBruxos, getBruxosById, createBruxo, deleteBruxo, updateBruxo };