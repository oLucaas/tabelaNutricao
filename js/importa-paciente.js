let botaoImportar = document.querySelector("#importar-paciente");

botaoImportar.addEventListener('click', function(){
    //XMLHttp: reponsavel por realizar requisições
    let xhr = new XMLHttpRequest();
    //Abrindo endereço e o tipo de requisição 
    xhr.open("GET", "https://raw.githubusercontent.com/loresgarcia/Pacientes-API/master/pacientes.json");
    //evento para retornar as informações da API
    xhr.addEventListener('load', function(){

        let erroAjax = document.querySelector("#erro-ajax");
        //Só adiciona quando URL estiver correta, codigo 200
        if(xhr.status == 200){
            erroAjax.classList.add("invisivel");
            var resposta = xhr.responseText;
            var pacientes = JSON.parse(resposta);
        
            //Iteração para adicionar todos os pacientes.
            pacientes.forEach(function (paciente){
            adicionaPacienteNaTabela(paciente);
        });
        }else{ 
            erroAjax.classList.remove("invisivel");   
        }
    });

    xhr.send()
});