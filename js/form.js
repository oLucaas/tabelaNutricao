//Acessa a tag <button> a partir da id
var botaoAdicionar = document.querySelector("#adicionar-paciente");

//Evento click e função com instruções para adicionar novos pacientes
botaoAdicionar.addEventListener("click", function(event){
    event.preventDefault();

    //Acessa a tag <form> para acessar a <input>
    var form = document.querySelector("#form-adiciona");
    
    //Acessa o valor do atributo name da tag <input>
    var paciente = dadosPacientesFormulario(form);
    
    

    var erros = validarPaciente(paciente);
    
    console.log(erros);
    //Se for um paciente inválido
    if(erros.length > 0){
        exibeMensagensDeErro(erros);
        return;
    }

    adicionaPacienteNaTabela(paciente);
    
    form.reset();

    //busca <ul> e depois esvazia seu conteúdo quando paciente adicionado
    let mensagensErro = document.querySelector("#mensagens-erro");
    mensagensErro.innerHTML = "";

});

function adicionaPacienteNaTabela(paciente){
    //Acessa a tag <tr> para acessar a <td>
    var pacienteTr = criaTr(paciente);
    /*Selecionando o elemento <tbody> e adicionando
    a nova tag <tr> a tabela*/
    var tabela = document.querySelector("#tabela-pacientes");
    tabela.appendChild(pacienteTr);
}

function exibeMensagensDeErro(erros){
    //Buscar a <ul>
    let ul = document.querySelector("#mensagens-erro");

    //Apagando as mensagens de erro
    ul.innerHTML = "";

    //Para cada item do array, vai fazer alguma coisa, uma function
    erros.forEach(function(erro){
        //Primeiro criar <li>
        let li = document.createElement("li");
        //adicionar o erro na ul
        li.textContent = erro;
        ul.appendChild(li);
    });
    
}

function dadosPacientesFormulario(form){
    
    var paciente = {
        nome: form.nome.value,
        peso: form.peso.value,
        altura: form.altura.value,
        gordura: form.gordura.value,
        imc: calculaIMC(form.peso.value, form.altura.value)
    }

    return paciente;
    
}

function criaTr(paciente){
    var pacienteTr = document.createElement("tr");
    pacienteTr.classList.add("paciente");

    //Adiciona o conteúdo das <td> dentro do <tr>
    pacienteTr.appendChild(criaTd(paciente.nome, "info-nome"));
    pacienteTr.appendChild(criaTd(paciente.peso, "info-peso"));
    pacienteTr.appendChild(criaTd(paciente.altura, "info-altura"));
    pacienteTr.appendChild(criaTd(paciente.gordura, "info-gordura"));
    pacienteTr.appendChild(criaTd(paciente.imc, "info-imc"));

    return pacienteTr;
}

function criaTd(dado, classe){
    var td = document.createElement("td");
    td.textContent = dado;
    td.classList.add(classe);

    return td;
}

function validarPaciente(paciente){

    var erros = [];

    if(paciente.nome.length == 0) erros.push("O nome não pode ser em branco.");
    
    if(!validarPeso(paciente.peso)) erros.push("Peso inválido!");
    
    if(!validarAltura(paciente.altura)) erros.push("Altura inválida!");

    if(paciente.gordura.length == 0) erros.push("A gordura não pode ser em branco.");

    if(paciente.peso.length == 0) erros.push("O peso não pode ser em branco.");

    if(paciente.altura.length == 0) erros.push("Altura não pode ser em branco.");

    return erros;
}