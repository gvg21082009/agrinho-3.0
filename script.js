// Calculadora de Lucro
function calcularLucro(){
    let receita = Number(document.getElementById("receita").value);
    let gasto = Number(document.getElementById("gasto").value);
    let lucro = receita - gasto;
    document.getElementById("lucro").innerHTML = `Lucro estimado: R$ ${lucro.toFixed(2)}`;
}

// Controle de Gastos
function adicionarGasto(){
    let descricao = document.getElementById("descricao").value;
    let valor = document.getElementById("valor").value;
    if(!descricao || !valor) return alert("Preencha todos os campos!");
    let lista = document.getElementById("listaGastos");
    let item = document.createElement("li");
    item.textContent = `${descricao} - R$ ${valor}`;
    lista.appendChild(item);
    document.getElementById("descricao").value = '';
    document.getElementById("valor").value = '';
}

// Controle de Irrigação
function verificarIrrigacao(){
    let umidade = Number(document.getElementById("umidade").value);
    let resultado = document.getElementById("resultadoIrrigacao");
    resultado.innerHTML = umidade < 40 
        ? "⚠️ Solo seco. Recomenda-se irrigação." 
        : "✅ Umidade adequada.";
}

// Calendário Agrícola
const culturas = {
    "Janeiro":"Milho e Feijão","Fevereiro":"Soja","Março":"Trigo",
    "Abril":"Aveia","Maio":"Cevada","Junho":"Trigo",
    "Julho":"Milho Safrinha","Agosto":"Feijão","Setembro":"Soja",
    "Outubro":"Milho","Novembro":"Arroz","Dezembro":"Hortaliças"
};
function consultarPlantio(){
    let mes = document.getElementById("mes").value;
    document.getElementById("plantio").textContent = `Plantio recomendado: ${culturas[mes]}`;
}

// Dicas Sustentáveis
const dicas = [
    "Utilize rotação de culturas.",
    "Evite desperdício de água.",
    "Faça análise do solo regularmente.",
    "Use cobertura vegetal.",
    "Invista em energia solar.",
    "Utilize compostagem orgânica.",
    "Proteja nascentes e rios."
];
function gerarDica(){
    let sorteio = Math.floor(Math.random() * dicas.length);
    document.getElementById("dica").textContent = dicas[sorteio];
}

// Produção Mensal com gráfico
let producoes = [];
const ctx = document.getElementById('grafico').getContext('2d');
const grafico = new Chart(ctx,{
    type:'line',
    data:{labels:[], datasets:[{label:'Produção (ton)', data:[], borderWidth:3, borderColor:'#4caf50', backgroundColor:'rgba(76, 175, 80, 0.2)'}]},
    options:{responsive:true, plugins:{legend:{display:true}}}
});
function registrarProducao(){
    let valor = Number(document.getElementById("producao").value);
    if(!valor) return alert("Informe a produção!");
    producoes.push(valor);
    grafico.data.labels.push("Mês " + producoes.length);
    grafico.data.datasets[0].data = producoes;
    grafico.update();
    document.getElementById("producao").value = '';
}