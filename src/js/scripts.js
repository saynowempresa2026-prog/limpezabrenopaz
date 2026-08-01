document.getElementById('formAgendamento').addEventListener('submit', function(event) {
    event.preventDefault();

    const numeroWhatsapp = "5546991032063"; 

    const nome = document.getElementById('nome').value.trim();
    const endereco = document.getElementById('endereco').value.trim();
    const tamanhoImovel = document.getElementById('tamanhoImovel').value;
    const servico = document.getElementById('servico').value;
    const formaPagamento = document.getElementById('formaPagamento').value;
    const dataInput = document.getElementById('data').value;
    const horario = document.getElementById('horario').value.trim();
    const observacoes = document.getElementById('observacoes').value.trim();

    let dataFormatada = dataInput;
    if (dataInput) {
        const partesData = dataInput.split('-');
        dataFormatada = `${partesData[2]}/${partesData[1]}/${partesData[0]}`;
    }

    let mensagem = `*NOVA SOLICITAÇÃO DE AGENDAMENTO*\n\n`;
    mensagem += `*Nome:* ${nome}\n`;
    mensagem += `*Endereço:* ${endereco}\n`;
    mensagem += `*Imóvel:* ${tamanhoImovel}\n`;
    mensagem += `*Serviço:* ${servico}\n`;
    mensagem += `*Pagamento:* ${formaPagamento}\n`;
    mensagem += `*Data desejada:* ${dataFormatada}\n`;
    mensagem += `*Horário:* ${horario}\n`;
    
    if (observacoes !== "") {
        mensagem += `*Observações:* ${observacoes}\n`;
    }

    const mensagemEncoded = encodeURIComponent(mensagem);
    const url = `https://wa.me/${numeroWhatsapp}?text=${mensagemEncoded}`;

    window.open(url, '_blank');
});